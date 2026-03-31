import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY || '',
  dangerouslyAllowBrowser: true // For demo purposes in a browser-only environment
});

export interface SearchQuery {
  medicine_name: string;
  dosage: string;
  preference: 'cheapest' | 'nearest' | 'generic' | 'none';
  location?: string;
}

export const parseNaturalLanguageSearch = async (query: string): Promise<SearchQuery | null> => {
  if (!import.meta.env.VITE_ANTHROPIC_API_KEY) {
    // Fallback for demo if no API key
    console.warn('Anthropic API key not found. Using simple parser.');
    return {
      medicine_name: query.split(' ')[0],
      dosage: '500mg',
      preference: 'none'
    };
  }

  try {
    const response = await anthropic.messages.create({
      model: "claude-3-haiku-20240307",
      max_tokens: 500,
      messages: [{
        role: "user",
        content: `Extract drug name, dosage, and user preference as structured JSON from this search query: "${query}". 
        Preferences can be 'cheapest', 'nearest', 'generic', or 'none'. 
        Return ONLY the JSON object. 
        Example: { "medicine_name": "ibuprofen", "dosage": "200mg", "preference": "cheapest", "location": "Liverpool" }`
      }],
    });

    const content = response.content[0];
    if (content.type === 'text') {
      return JSON.parse(content.text);
    }
    return null;
  } catch (error) {
    console.error('AI Search Error:', error);
    return null;
  }
};
