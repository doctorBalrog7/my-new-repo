import { apiRequest } from "../api/client";
import { endpoints } from "../api/endpoints";
import { USE_MOCKS } from "../config/env";
import { getRandomQuote as getMockRandomQuote } from "../mocks/quotes";
import { getRandomInspirationalImage as getMockRandomInspirationalImage } from "../mocks/inspirationalImages";
import type { Quote } from "../models/quote";
import type { InspirationalImage } from "../models/inspirationalImage";
import type { QuoteImageResponse } from "../models/QuoteImageResponse";

export async function getRandomQuoteAndImage(): Promise<QuoteImageResponse> {
  if (USE_MOCKS) {
    let quote: Quote = getMockRandomQuote();
    let image: InspirationalImage = getMockRandomInspirationalImage();

    return Promise.resolve({ quote, image });
  }

  return apiRequest<QuoteImageResponse>(`${endpoints.quotes}/random`);
}
