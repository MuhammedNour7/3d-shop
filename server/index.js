import express from 'express';
import * as dotenv from 'dotenv';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import dalleRoutes from './routes/dalle.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Manual .env loader to handle encoding/BOM issues
const envPath = path.resolve(__dirname, '.env');
if (fs.existsSync(envPath)) {
  let content = fs.readFileSync(envPath, 'utf8');
  if (content.includes('\u0000')) {
    content = fs.readFileSync(envPath, 'utf16le');
  }
  content = content.replace(/^\uFEFF/, '');
  content.split(/\r?\n/).forEach((line) => {
    const trimmedLine = line.trim();
    if (trimmedLine && !trimmedLine.startsWith('#')) {
      const [key, ...valueParts] = trimmedLine.split('=');
      const cleanKey = key.replace(/[^a-zA-Z0-9_]/g, '').trim();
      if (cleanKey === 'OPENAI_API_KEY') {
        process.env.OPENAI_API_KEY = valueParts.join('=').trim();
      }
    }
  });
}

const app = express();
app.use(cors());
app.use(express.json({ limit: "50mb" }))

app.use("/api/v1/dalle", dalleRoutes);

app.get('/', (req, res) => {
  res.status(200).json({ message: "Hello from DALL.E" })
})

app.listen(8080, () => console.log('Server has started on port 8080'))