const API_URL = 'http://localhost:3000/api';

export const ApiService = {
  parseTransaction: async (input: string) => {
    const response = await fetch(`${API_URL}/parse-transaction`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ input }),
    });
    if (!response.ok) throw new Error('Failed to parse transaction');
    return response.json();
  },

  scanReceipt: async (file: File) => {
    const formData = new FormData();
    formData.append('receipt', file);
    const response = await fetch(`${API_URL}/scan-receipt`, {
      method: 'POST',
      body: formData,
    });
    if (!response.ok) throw new Error('Failed to scan receipt');
    return response.json();
  },

  generateInsight: async (transactions: any[]) => {
    const response = await fetch(`${API_URL}/generate-insight`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ transactions }),
    });
    if (!response.ok) throw new Error('Failed to generate insight');
    return response.json();
  }
};
