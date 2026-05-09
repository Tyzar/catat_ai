import { Request, Response } from 'express';
import { GeminiService } from '../services/gemini.service';

const geminiService = new GeminiService();

export const parseTransaction = async (req: Request, res: Response) => {
  try {
    const { input } = req.body;
    if (!input) {
      return res.status(400).json({ error: 'Input text is required' });
    }
    const result = await geminiService.parseTransaction(input);
    res.json(result);
  } catch (error: any) {
    console.error('Error parsing transaction:', error);
    res.status(500).json({ error: 'Failed to parse transaction' });
  }
};

export const scanReceipt = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Receipt image is required' });
    }
    const result = await geminiService.scanReceipt(req.file.buffer, req.file.mimetype);
    res.json(result);
  } catch (error: any) {
    console.error('Error scanning receipt:', error);
    res.status(500).json({ error: 'Failed to scan receipt' });
  }
};

export const generateInsight = async (req: Request, res: Response) => {
  try {
    const { transactions } = req.body;
    if (!transactions || !Array.isArray(transactions)) {
      return res.status(400).json({ error: 'Transactions array is required' });
    }
    const result = await geminiService.generateInsight(transactions);
    res.json(result);
  } catch (error: any) {
    console.error('Error generating insight:', error);
    res.status(500).json({ error: 'Failed to generate insight' });
  }
};
