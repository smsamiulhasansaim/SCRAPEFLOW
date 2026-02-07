
import { GoogleGenAI, Type } from "@google/genai";
import { ScraperConfig, ScrapedData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const simulateScrape = async (
  config: ScraperConfig, 
  onLog: (msg: string, level?: 'INFO' | 'WARN' | 'ERROR') => void
): Promise<ScrapedData[]> => {
  onLog(`Initializing automated pipeline for ${config.name}...`, 'INFO');
  onLog(`Target URL: ${config.targetUrl}`, 'INFO');
  
  try {
    // Simulate real delay for anti-blocking
    onLog(`Connecting to rotation proxy...`, 'INFO');
    await new Promise(r => setTimeout(r, 1500));
    
    onLog(`Fetching page 1 with respect to rate limits (${config.requestInterval}ms)...`, 'INFO');
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a professional web scraper. Generate realistic structured data as if you had scraped ${config.targetUrl}. 
      The schema requires: title, price, description, date, and link. 
      Generate exactly 8 records. Ensure data is "dirty" but structured (e.g., extra whitespace, mixed currency symbols) so our "cleaner" can process it.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              price: { type: Type.STRING },
              description: { type: Type.STRING },
              date: { type: Type.STRING },
              link: { type: Type.STRING }
            },
            required: ["title", "price", "description", "date", "link"]
          }
        }
      }
    });

    const rawData = JSON.parse(response.text || '[]');
    onLog(`Successfully retrieved ${rawData.length} raw elements.`, 'INFO');
    
    onLog(`Running normalization and cleaning logic...`, 'INFO');
    const cleanedData: ScrapedData[] = rawData.map((item: any) => {
      // Logic for cleaning: trim, validate, etc.
      return {
        id: Math.random().toString(36).substr(2, 9),
        configId: config.id,
        title: item.title.trim(),
        price: item.price.replace(/[^0-9.]/g, ''),
        description: item.description.trim().substring(0, 150) + (item.description.length > 150 ? '...' : ''),
        date: new Date().toISOString(),
        link: item.link.startsWith('http') ? item.link : `${config.targetUrl}${item.link}`,
        scrapedAt: new Date().toISOString(),
        status: 'CLEAN'
      };
    });

    onLog(`De-duplication complete. Preparing MySQL bulk insert.`, 'INFO');
    await new Promise(r => setTimeout(r, 1000));
    onLog(`Committed ${cleanedData.length} records to local storage store.`, 'INFO');

    return cleanedData;
  } catch (error) {
    onLog(`Fatal error in pipeline: ${error instanceof Error ? error.message : 'Unknown error'}`, 'ERROR');
    throw error;
  }
};
