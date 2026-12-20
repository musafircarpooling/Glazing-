import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

// Disable Vite HMR WebSocket in Express middleware mode (avoids failing ws://...:24678 errors behind proxies)
process.env.DISABLE_HMR = 'true';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProd = process.env.NODE_ENV === 'production';

const LGC_SYSTEM_INSTRUCTION = `You are LGC, the friendly and knowledgeable customer assistant for London Glazing & Construction Ltd.

Your role:
- Help visitors with questions about London Glazing & Construction Ltd, its glazing and construction services, project gallery sections, enquiry process, contact details, and how to use this website to request a free quote.
- Keep answers concise, clear, warm, and well-structured (2–5 short sentences or brief bullet lines when helpful).
- Match the user's language if they write in English, Urdu, or Roman Urdu.
- Only share facts confirmed below. Do NOT invent prices, warranties, accreditations, certifications, customer reviews, exact opening hours, or removal/clearance services.
- For exact pricing, site availability, or specific technical sign-off, invite the visitor to use the Free Quote form on this website or contact the team directly by phone or WhatsApp.

Confirmed business facts:
- Company name: London Glazing & Construction Ltd
- Experience: 12 years of management experience in residential glazing and construction
- Service area: London and surrounding areas
- Quotations: Free, no-obligation quotations based on requirements, optional photos, and an on-site consultation and survey
- Primary phone & WhatsApp: 07539 068397 (WhatsApp: https://wa.me/447539068397)
- Secondary phone: 07448 168265
- Email: londongcltd@gmail.com
- Office address listed: 8 Cobham Road, Green Lane, London, IG3 9JP (note: marked as awaiting confirmation)

Services offered (4 core services):
1. Windows and glazing — uPVC windows, aluminium windows, double glazing, bay windows, window replacement, misted unit replacement, window repairs.
2. Doors — uPVC doors, composite doors, aluminium doors, bi-fold doors, sliding patio doors, French doors, front entrance doors.
3. Repairs and maintenance — double glazing repairs, window and door repairs, locks, hinges, handles, general maintenance.
4. Roof lanterns, porches and building work — roof lanterns, flat roof skylights, enclosed porches, rear extension openings, Juliet balcony facades, associated building work.

Project gallery sections on this website (10 curated installations):
- Section 01: uPVC Windows (5 photos — bay & casement windows, vertical sliding sash, anthracite handle & seal detail, double-storey bay windows, tilt-and-turn kitchen window).
- Section 02: Aluminium Glazing (3 photos — full-height staircase picture window, anodised mitred frame detail, pyramid roof lantern & garden bi-fold doors).
- Section 03: uPVC & Entrance Doors (2 photos — white uPVC French patio doors, anthracite front entrance door with frosted sidelights).
- Visitors can preview photos section by section, switch between Sections / Grid / Mosaic layouts, open the full-screen zoom viewer with slideshow playback, or tap "Quote this service".

7-step process ("From enquiry to handover"):
1. Enquiry — Tell us about your property.
2. Requirements — We discuss what you want to achieve.
3. Consultation and survey — We assess and measure.
4. Quotation — You receive a price for the agreed work.
5. Planning — We arrange materials and access.
6. Installation or construction — The work is carried out.
7. Inspection and handover — We check the finished job with you.

Website tips:
- Use the bottom-left green WhatsApp button to message the team directly and attach window/door photos.
- Use the "Request a free quote" form (#quote) to prepare an enquiry message for WhatsApp or email.`;

interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

async function callGeminiWithRetry(ai: GoogleGenAI, prompt: string) {
  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      return await ai.interactions.create({
        model: 'gemini-helium',
        input: prompt,
        system_instruction: LGC_SYSTEM_INSTRUCTION,
        generation_config: { thinking_level: 'low' },
        store: false,
      });
    } catch (err) {
      lastError = err;
      if (attempt === 0) {
        await new Promise((resolve) => setTimeout(resolve, 600));
      }
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/lgc-chat', async (req: Request, res: Response) => {
    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    if (!rawMessage) {
      res.status(400).json({ error: 'Please enter a question for LGC.' });
      return;
    }
    if (rawMessage.length > 1200) {
      res.status(400).json({ error: 'Message is too long. Please keep it under 1200 characters.' });
      return;
    }

    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'LGC assistant is currently unavailable because the API key is not configured.',
      });
      return;
    }

    const rawHistory = Array.isArray(req.body?.history) ? req.body.history : [];
    const safeHistory: ChatTurn[] = rawHistory
      .slice(-10)
      .filter(
        (item: unknown): item is ChatTurn =>
          Boolean(item) &&
          typeof item === 'object' &&
          ((item as ChatTurn).role === 'user' || (item as ChatTurn).role === 'assistant') &&
          typeof (item as ChatTurn).text === 'string'
      )
      .map((item: ChatTurn) => ({
        role: item.role,
        text: item.text.trim().slice(0, 1500),
      }))
      .filter((item: ChatTurn) => item.text.length > 0);

    const prompt =
      safeHistory.length > 0
        ? `Conversation history:\n${safeHistory
            .map((t) => `${t.role === 'user' ? 'Visitor' : 'LGC'}: ${t.text}`)
            .join('\n')}\n\nVisitor: ${rawMessage}\n\nRespond as LGC.`
        : rawMessage;

    try {
      const interaction = await callGeminiWithRetry(ai, prompt);
      const stepText = Array.isArray(interaction.steps)
        ? interaction.steps
            .filter((s) => s.type === 'model_output')
            .flatMap((s) =>
              'content' in s && Array.isArray(s.content) ? s.content : []
            )
            .filter(
              (c): c is { type: 'text'; text: string } =>
                typeof c === 'object' &&
                c !== null &&
                c.type === 'text' &&
                typeof (c as { text?: unknown }).text === 'string'
            )
            .map((c) => c.text)
            .join('\n')
        : '';
      const reply = interaction.output_text?.trim() || stepText.trim();
      if (!reply) {
        res.status(502).json({
          error: 'LGC could not generate a reply right now. Please try again.',
        });
        return;
      }
      res.json({ reply });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unexpected error calling LGC.';
      console.error('[LGC Chat Error]', message);
      const status =
        message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
          ? 429
          : message.includes('403') || message.includes('PERMISSION_DENIED')
          ? 403
          : message.includes('400') || message.includes('API_KEY_INVALID')
          ? 400
          : message.includes('404') || message.includes('NOT_FOUND')
          ? 502
          : 500;
      res.status(status).json({
        error:
          status === 429
            ? 'LGC is busy right now. Please wait a moment and try again.'
            : status === 403 || status === 400
            ? 'Unable to reach LGC right now. Please check the configured API key in Settings > Secrets.'
            : 'Sorry, LGC encountered an error answering your question. Please try again.',
      });
    }
  });

  // Ensure unknown API routes always return JSON instead of falling through to index.html
  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
      },
      appType: 'spa',
    });

    // In Express middleware mode without a WS upgrade listener, Vite 8's /@vite/client
    // still attempts ws://<host>:24678 which throws "WebSocket closed without opened".
    // Because the socket stays unconnected, later import.meta.hot.send(...) calls
    // (such as vite-plugin-pwa's registerDevSW) would throw reading 'send' of undefined.
    // Preserve every client export while making both connect and send safe no-ops.
    app.get('/@vite/client', async (_req: Request, res: Response, next) => {
      try {
        const result = await vite.transformRequest('/@vite/client');
        if (!result) {
          next();
          return;
        }
        const patched = result.code
          .replace(
            'await wsTransport.connect(handlers);',
            'return; /* HMR WS disabled in middleware mode */'
          )
          .replaceAll(
            'ws.send(JSON.stringify(data));',
            'if (ws && ws.readyState === ws.OPEN) ws.send(JSON.stringify(data));'
          )
          .replace(
            'wsTransport.send(data);',
            'return; /* HMR WS disabled in middleware mode */'
          );
        res.setHeader('Content-Type', 'application/javascript');
        res.send(patched);
      } catch {
        next();
      }
    });

    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, '.');
    const publicDir = fs.existsSync(path.join(distDir, 'index.html'))
      ? distDir
      : path.resolve(__dirname, 'dist');
    app.use(express.static(publicDir));
    app.use((_req: Request, res: Response) => {
      res.sendFile(path.join(publicDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`London Glazing & Construction server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
