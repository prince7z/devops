import {ChatOpenAI} from "@langchain/openai";
import dotenv from 'dotenv';
dotenv.config();

const client = new ChatOpenAI({
  apiKey: process.env.OR,
  model: 'openrouter/free',
  configuration: {
    baseURL: "https://openrouter.ai/api/v1",
  }

});

export default client;  
