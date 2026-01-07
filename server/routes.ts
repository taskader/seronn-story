import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";
import fs from "fs";
import path from "path";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post(api.subscribers.create.path, async (req, res) => {
    try {
      const input = api.subscribers.create.input.parse(req.body);
      
      const existing = await storage.getSubscriberByEmail(input.email);
      if (existing) {
        // Idempotent success
        return res.status(201).json(existing);
      }

      const subscriber = await storage.createSubscriber(input);
      res.status(201).json(subscriber);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Audio narration generation endpoint
  const audioSchema = z.object({
    sectionId: z.string(),
    script: z.string(),
    voice: z.enum(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer']).default('onyx'),
  });

  const audioDir = path.join(process.cwd(), 'public', 'audio');
  if (!fs.existsSync(audioDir)) {
    fs.mkdirSync(audioDir, { recursive: true });
  }

  app.post('/api/audio/generate', async (req, res) => {
    try {
      const { sectionId, script, voice } = audioSchema.parse(req.body);
      
      const filename = `${sectionId}.mp3`;
      const filepath = path.join(audioDir, filename);
      
      // Check if already cached
      if (fs.existsSync(filepath)) {
        return res.json({ url: `/api/audio/${sectionId}`, cached: true });
      }

      // Generate audio with OpenAI TTS
      const mp3 = await openai.audio.speech.create({
        model: 'tts-1',
        voice: voice,
        input: script,
      });

      const buffer = Buffer.from(await mp3.arrayBuffer());
      fs.writeFileSync(filepath, buffer);

      res.json({ url: `/api/audio/${sectionId}`, cached: false });
    } catch (err) {
      console.error('Audio generation error:', err);
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: 'Invalid request body' });
      }
      res.status(500).json({ message: 'Failed to generate audio' });
    }
  });

  app.get('/api/audio/:sectionId', async (req, res) => {
    const { sectionId } = req.params;
    const filename = `${sectionId}.mp3`;
    const filepath = path.join(audioDir, filename);
    
    if (fs.existsSync(filepath)) {
      res.sendFile(filepath);
    } else {
      res.status(404).json({ message: 'Audio not found' });
    }
  });

  // Access request endpoint
  const accessRequestSchema = z.object({
    companyName: z.string().min(2),
    contactName: z.string().min(2),
    role: z.string().min(2).optional(),
    email: z.string().email(),
    linkedinUrl: z.string().url().optional(),
    phone: z.string().optional(),
    industry: z.enum(['propFirm', 'brokerExchange', 'cryptoCasino', 'other']),
    companySize: z.string().min(1),
    currentVolume: z.string().optional(),
    message: z.string().optional()
  });

  app.post('/api/access-requests', async (req, res) => {
    try {
      const data = accessRequestSchema.parse(req.body);
      const accessRequest = await storage.createAccessRequest(data);
      res.status(201).json(accessRequest);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      console.error('Access request error:', err);
      res.status(500).json({ message: 'Failed to submit request' });
    }
  });

  return httpServer;
}
