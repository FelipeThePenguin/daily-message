import axios from "axios";
import { useState } from "react";
import { Link } from "react-router";
import "./QuoteInput.css";

export default function QuoteInput() {
  const [quote, setQuote] = useState([""]);
  const [quotedBy, setQuotedBy] = useState([""]);

  const createQuote = async () => {
    const response = await axios.post("/api/quotes", {
      quote: quote.length === 1 ? quote[0] : quote,
      quotedBy: quotedBy.length === 1 ? quotedBy[0] : quotedBy,
      type: quote.length === 1 ? "quote" : "conversation",
    });
    response;
    setQuote([""]);
    setQuotedBy([""]);
    console.log({
      quote: quote.length === 1 ? quote[0] : quote,
      quotedBy: quotedBy.length === 1 ? quotedBy[0] : quotedBy,
      type: quote.length === 1 ? "quote" : "conversation",
    });
  };

  const createQuoteInput = () => {
    setQuote([...quote, ""]);
    setQuotedBy([...quotedBy, ""]);
  };

  const deleteQuoteInput = (index) => {
    setQuote(
      quote.filter((quoteDetails, i) => {
        return i !== index;
      }),
    );

    setQuotedBy(
      quotedBy.filter((quoteDetails, i) => {
        return i !== index;
      }),
    );
  };

  return (
    <div className="quote-input-container">
      <div className="quote-list-container">
        {quote.map((quoteDetails, index) => {
          return (
            <div className="quote-tab">
              <div className="quote-tab-top">
                <button 
                className="close-button"
                onClick={() => deleteQuoteInput(index)}>X</button>
              </div>
              <textarea
                value={quote[index]}
                onChange={(e) => {
                  setQuote(
                    quote.map((quoteDetails2, i) => {
                      if (i === index) {
                        return e.target.value;
                      } else {
                        return quote[i];
                      }
                    }),
                  );
                }}
                className="quote-input quoteInput"
                placeholder="Quote"
              />
              <input
                value={quotedBy[index]}
                onChange={(e) => {
                  setQuotedBy(
                    quotedBy.map((quoteDetails, i) => {
                      if (i === index) {
                        return e.target.value;
                      } else {
                        return quotedBy[i];
                      }
                    }),
                  );
                }}
                className="quote-by-input quoteByInput"
                placeholder="Quoted by"
              />
            </div>
          );
        })}
      </div>
      <div className="bottom-row">
        <Link to="/edit"><button className="enter-button">Go to Edit</button></Link>
        <button className="enter-button" onClick={createQuoteInput}>
          +
        </button>
        <button className="enter-button" onClick={createQuote}>
          Enter
        </button>
      </div>
    </div>
  );
}
