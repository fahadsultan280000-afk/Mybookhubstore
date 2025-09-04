require('dotenv').config();
const { HfInference } = require('@huggingface/inference');

// Initialize the Hugging Face Inference client
const hf = new HfInference(process.env.HUGGING_FACE_TOKEN);

// The model we want to use for text generation
const model = 'meta-llama/Meta-Llama-3-8B-Instruct';

/**
 * Generates text using the Hugging Face Inference API.
 * @param {string} prompt - The text prompt to send to the model.
 * @returns {Promise<string>} The generated text.
 */
const generateText = async (prompt) => {
  try {
    const result = await hf.textGeneration({
      model: model,
      inputs: prompt,
      parameters: {
        max_new_tokens: 250, // Adjust as needed
        temperature: 0.7,
        repetition_penalty: 1.2,
      },
    });
    return result.generated_text;
  } catch (error) {
    console.error('Error generating text with Hugging Face API:', error);
    throw new Error('Failed to generate text.');
  }
};

module.exports = { generateText };
