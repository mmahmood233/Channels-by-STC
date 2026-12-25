// File purpose: Creates the OpenAI client used by AI features.
import OpenAI from "openai";

let client: OpenAI | undefined;

// Server-side only — never import this in client components.
// Created on first use so the app builds without an API key.
export function getOpenAI(): OpenAI {
  client ??= new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  return client;
}
