import "./Home.css";
import { useState, useEffect } from 'react';
import type { Quote } from "../models/quote.ts";
import type { InspirationalImage } from "../models/inspirationalImage.ts";
import type { QuoteImageResponse } from "../models/QuoteImageResponse.ts";
import { getRandomQuoteAndImage } from "../services/quoteService.ts";

export default function Home() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [image, setImage] = useState<InspirationalImage | null>(null);

  useEffect(() => {
    // fetch random quote and image pair
    getRandomQuoteAndImage().then((response: QuoteImageResponse) => {
      setQuote(response.quote);
      setImage(response.image);
    });
  }, []);

  const renderQuoteText = () => {
    if (!quote) {
      return <p>Loading...</p>;
    }
    return (
      <>
        <h1 className="quote">{quote.text}</h1>
        <p className="quoter">{`- ${quote.author}`}</p>
      </>
    )
  }

  return (
    <div className="home-page" style={image ? {background: `url(${image?.url}) center/cover no-repeat`} : {}}>
      <div className="container">
        {renderQuoteText()}
      </div>
    </div>
  );
}
