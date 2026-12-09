import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { processEnquiry, writeEnquiryResult } from './api/send-enquiry.js';
import { MAX_JSON_BODY_BYTES, MAX_STAFF_DRAFT_BODY_BYTES } from './api/app-store-intake/_lib.js';
import { handleUploadUrl } from './api/app-store-intake/upload-url.js';
import { handleDeleteUpload } from './api/app-store-intake/upload.js';
import { handleSubmitIntake } from './api/app-store-intake/index.js';
import { handleStaffSession } from './api/app-store-intake/staff/session.js';
import { handleStaffIntake } from './api/app-store-intake/staff/index.js';

function createVercelResAdapter(res) {
  return {
    setHeader(name, value) {
      res.setHeader(name, value);
      return this;
    },
    status(code) {
      res.statusCode = code;
      return this;
    },
    json(data) {
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(data));
    },
    end(data) {
      res.end(data);
    },
  };
}

function applyLoopbackCors(req, res) {
  const origin = req.headers?.origin;
  if (typeof origin !== 'string') return;
  try {
    const parsed = new URL(origin);
    if (parsed.hostname === '127.0.0.1' || parsed.hostname === 'localhost') {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Access-Control-Allow-Credentials', 'true');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
      res.setHeader('Vary', 'Origin');
    }
  } catch {
    // Ignore malformed origin headers.
  }
}

function readJsonBody(req, maxBytes = MAX_JSON_BODY_BYTES) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    let tooLarge = false;
    req.on('data', (chunk) => {
      if (tooLarge) return;
      total += chunk.length;
      if (total > maxBytes) {
        tooLarge = true;
        chunks.length = 0;
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (tooLarge) {
        reject(Object.assign(new Error('Request payload too large.'), { status: 413 }));
        return;
      }
      const raw = Buffer.concat(chunks).toString();
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(Object.assign(new Error('Invalid JSON'), { status: 400 }));
      }
    });
    req.on('error', reject);
  });
}

function localApiPlugin(env) {
  return {
    name: 'local-api',
    configureServer(server) {
      // Register specific intake routes BEFORE /api/app-store-intake to prevent Connect prefix swallowing
      server.middlewares.use('/api/app-store-intake/staff/session', async (req, res, next) => {
        if (req.url && req.url !== '/' && !req.url.startsWith('/?')) return next();
        applyLoopbackCors(req, res);
        const adapter = createVercelResAdapter(res);
        if (req.method === 'OPTIONS') return handleStaffSession(req, adapter, env);
        try {
          if (req.method === 'POST') req.body = await readJsonBody(req);
          await handleStaffSession(req, adapter, env);
        } catch (err) {
          adapter.status(err.status || 400).json({ error: err.message || 'Invalid request' });
        }
      });

      server.middlewares.use('/api/app-store-intake/staff', async (req, res, next) => {
        if (req.url && req.url !== '/' && !req.url.startsWith('/?')) return next();
        applyLoopbackCors(req, res);
        const adapter = createVercelResAdapter(res);
        if (req.method === 'OPTIONS') return handleStaffIntake(req, adapter, env);
        try {
          if (req.method === 'PUT' || req.method === 'POST' || req.method === 'PATCH') {
            req.body = await readJsonBody(req, MAX_STAFF_DRAFT_BODY_BYTES);
          }
          await handleStaffIntake(req, adapter, env);
        } catch (err) {
          adapter.status(err.status || 400).json({ error: err.message || 'Invalid request' });
        }
      });

      server.middlewares.use('/api/app-store-intake/upload-url', async (req, res, next) => {
        if (req.url && req.url !== '/' && !req.url.startsWith('/?')) return next();
        const adapter = createVercelResAdapter(res);
        if (req.method === 'OPTIONS') return handleUploadUrl(req, adapter, env);
        try {
          req.body = await readJsonBody(req);
          await handleUploadUrl(req, adapter, env);
        } catch (err) {
          adapter.status(err.status || 400).json({ error: err.message || 'Invalid request' });
        }
      });

      server.middlewares.use('/api/app-store-intake/upload', async (req, res, next) => {
        if (req.url && req.url !== '/' && !req.url.startsWith('/?')) return next();
        const adapter = createVercelResAdapter(res);
        if (req.method === 'OPTIONS') return handleDeleteUpload(req, adapter, env);
        try {
          req.body = await readJsonBody(req);
          await handleDeleteUpload(req, adapter, env);
        } catch (err) {
          adapter.status(err.status || 400).json({ error: err.message || 'Invalid request' });
        }
      });

      server.middlewares.use('/api/app-store-intake', async (req, res, next) => {
        if (req.url && req.url !== '/' && !req.url.startsWith('/?')) return next();
        const adapter = createVercelResAdapter(res);
        if (req.method === 'OPTIONS') return handleSubmitIntake(req, adapter, env);
        try {
          req.body = await readJsonBody(req);
          await handleSubmitIntake(req, adapter, env);
        } catch (err) {
          adapter.status(err.status || 400).json({ error: err.message || 'Invalid request' });
        }
      });

      server.middlewares.use('/api/enquiry', (req, res, next) => {
        if (req.method === 'OPTIONS') {
          res.statusCode = 204;
          res.end();
          return;
        }

        if (req.method !== 'POST') {
          next();
          return;
        }

        const chunks = [];
        req.on('data', (chunk) => chunks.push(chunk));
        req.on('end', async () => {
          try {
            const result = await processEnquiry(
              {
                body: Buffer.concat(chunks).toString('utf8'),
                headers: req.headers,
                ip: req.socket?.remoteAddress,
              },
              { env },
            );
            writeEnquiryResult(res, result);
          } catch (err) {
            console.error('Enquiry dev handler failed:', err?.name || 'Error');
            writeEnquiryResult(res, { status: 500, error: 'Could not send enquiry.' });
          }
        });
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) {
          next();
          return;
        }
        const queryIndex = req.url.indexOf('?');
        const path = queryIndex === -1 ? req.url : req.url.slice(0, queryIndex);
        const query = queryIndex === -1 ? '' : req.url.slice(queryIndex);
        if (path === '/' || path.startsWith('/assets/') || path.includes('.')) {
          next();
          return;
        }
        const rel = path.replace(/^\//, '').replace(/\/$/, '');
        const htmlFile = join(process.cwd(), 'dist', `${rel}.html`);
        const direct = join(process.cwd(), 'dist', rel);
        if (existsSync(htmlFile)) {
          req.url = `/${rel}.html${query}`;
        } else if (!existsSync(direct)) {
          req.url = `/404.html${query}`;
        }
        next();
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react(), tailwindcss(), localApiPlugin(env)],
    ssr: {
      noExternal: ['react-router', 'react-router-dom', 'framer-motion', 'lenis'],
    },
  };
});
