import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export async function analyzeItemPhoto(base64Image) {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
  const prompt = `Analyze this clothing item. Respond ONLY with JSON (no markdown):
{"categoryId":"camiseta","color":{"name":"nombre del color en español","hex":"#hexcode"},"suggestedName":"nombre descriptivo"}`;

  try {
    const result = await model.generateContent([
      {
        inlineData: {
          data: base64Image,
          mimeType: 'image/jpeg',
        },
      },
      { text: prompt },
    ]);
    const text = result.response.text();
    const json = text.replace(/```json|```/g, '').trim();
    return JSON.parse(json);
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}

export async function analyzeOutfitPhoto(base64Image) {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
  const prompt = `Analyze outfit. Respond ONLY with JSON:
{"top":{"name":"...","hex":"#..."},"bottom":{"name":"...","hex":"#..."},"shoes":{"name":"...","hex":"#..."}}`;

  try {
    const result = await model.generateContent([
      {
        inlineData: {
          data: base64Image,
          mimeType: 'image/jpeg',
        },
      },
      { text: prompt },
    ]);
    const text = result.response.text();
    const json = text.replace(/```json|```/g, '').trim();
    return JSON.parse(json);
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}

export async function analyzePiecePhoto(base64Image) {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
  const prompt = `Clothing piece. Respond ONLY with JSON:
{"piece":"top|bottom|shoes","color":{"name":"...","hex":"#..."}}`;

  try {
    const result = await model.generateContent([
      {
        inlineData: {
          data: base64Image,
          mimeType: 'image/jpeg',
        },
      },
      { text: prompt },
    ]);
    const text = result.response.text();
    const json = text.replace(/```json|```/g, '').trim();
    return JSON.parse(json);
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}

export async function analyzeOutfitText(text) {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
  const prompt = `Parse: "${text}". Respond ONLY with JSON:
{"top":{"name":"...","hex":"#..."},"bottom":{"name":"...","hex":"#..."},"shoes":{"name":"...","hex":"#..."}}`;

  try {
    const result = await model.generateContent(prompt);
    const response_text = result.response.text();
    const json = response_text.replace(/```json|```/g, '').trim();
    return JSON.parse(json);
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}

export async function analyzePieceText(text) {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
  const prompt = `Parse: "${text}". Respond ONLY with JSON:
{"piece":"top|bottom|shoes","color":{"name":"...","hex":"#..."}}`;

  try {
    const result = await model.generateContent(prompt);
    const response_text = result.response.text();
    const json = response_text.replace(/```json|```/g, '').trim();
    return JSON.parse(json);
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}

export async function resolveColor(description) {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
  const prompt = `Color: "${description}". Respond ONLY with JSON:
{"name":"nombre en español","hex":"#hexcode"}`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const json = text.replace(/```json|```/g, '').trim();
    return JSON.parse(json);
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}