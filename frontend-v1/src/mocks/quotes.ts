import type { Quote } from "../models/quote";

export const quotes: Quote[] = [
  {
    id: "gretzky-1",
    text: "You miss 100% of the shots you don't take.",
    author: "Wayne Gretzky",
  },
  {
    id: "johnson-1",
    text: "The best motivation always comes from within.",
    author: "Michael Johnson",
  },
  {
    id: "ali-1",
    text: "Champions aren't made in the gyms. Champions are made from something they have deep inside them -- a desire, a dream, a vision.",
    author: "Muhammad Ali",
  },
  {
    id: "dorsett-1",
    text: "To succeed… You need to find something to hold on to, something to motivate you, something to inspire you.",
    author: "Tony Dorsett",
  }
];

export const getRandomQuote = (): Quote => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}
