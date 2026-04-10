import type { Quote } from "./quote";
import type { InspirationalImage } from "./inspirationalImage";

export type QuoteImageResponse = {
  quote: Quote;
  image: InspirationalImage;
};