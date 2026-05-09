import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { 
  TRANSACTION_PARSING_PROMPT, 
  RECEIPT_SCANNING_PROMPT, 
  INSIGHT_GENERATION_PROMPT 
} from '../utils/prompts';

dotenv.config();

const client = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || ''
});

export class GeminiService {
  private modelId = 'gemini-1.5-flash';

  async parseTransaction(input: string) {
    const prompt = TRANSACTION_PARSING_PROMPT.replace('{input}', input);
    const result = await client.models.generateContent({
      model: this.modelId,
      contents: prompt
    });
    
    const text = result.text;
    if (!text) throw new Error('No response from AI');
    
    const jsonStr = text.replace(/```json|```/g, '').trim();
    return JSON.parse(jsonStr);
  }

  async scanReceipt(fileBuffer: Buffer, mimeType: string) {
    const prompt = RECEIPT_SCANNING_PROMPT;
    
    const result = await client.models.generateContent({
      model: this.modelId,
      contents: [
        {
          role: 'user',
          parts: [
            { text: prompt },
            {
              inlineData: {
                data: fileBuffer.toString('base64'),
                mimeType
              }
            }
          ]
        }
      ]
    });

    const text = result.text;
    if (!text) throw new Error('No response from AI');
    
    const jsonStr = text.replace(/```json|```/g, '').trim();
    return JSON.parse(jsonStr);
  }

  async generateInsight(transactions: any[]) {
    const prompt = INSIGHT_GENERATION_PROMPT.replace('{transactions}', JSON.stringify(transactions));
    const result = await client.models.generateContent({
      model: this.modelId,
      contents: prompt
    });
    
    const text = result.text;
    if (!text) throw new Error('No response from AI');
    
    const jsonStr = text.replace(/```json|```/g, '').trim();
    return JSON.parse(jsonStr);
  }
}
