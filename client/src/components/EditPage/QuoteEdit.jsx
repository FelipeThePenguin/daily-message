import { useState } from "react";
import "./QuoteEdit.css";

export default function QuoteEdit({ quoteDetails, deleteQuote, updateQuote }) {
  const [quote, setQuote] = useState(quoteDetails.quote);
  const [quotedBy, setQuotedBy] = useState(quoteDetails.quotedBy);
  const [currentPosition, setCurrentPosition] = useState(0);

  return (
    <div className="quote-edit">
      <div className="quote-edit-top">
        <button
          className="close-button"
          onClick={() => deleteQuote(quoteDetails["_id"])}
        >
          X
        </button>
      </div>
      <textarea
        className="quote-input"
        value={quoteDetails.type === "quote" ? quote : quote[currentPosition]}
        onChange={(e) => {
          console.log(quote);
          if (quoteDetails.type === "quote") {
            setQuote(e.target.value);
          } else if (quoteDetails.type === "conversation") {
            setQuote(
              quote.map((quoteItem, i) => {
                if (i === currentPosition) {
                  return e.target.value;
                } else {
                  return quoteItem;
                }
              }),
            );
          }
        }}
      />
      <input
        className="quote-by-input"
        value={
          quoteDetails.type === "quote" ? quotedBy : quotedBy[currentPosition]
        }
        onChange={(e) => {
          if (quoteDetails.type === "quote") {
            setQuotedBy(e.target.value);
          } else if (quoteDetails.type === "conversation") {
            setQuotedBy(
              quotedBy.map((quotedByItem, i) => {
                if (i === currentPosition) {
                  return e.target.value;
                } else {
                  return quotedByItem;
                }
              }),
            );
          }
        }}
      />
      <div className="quote-options">
        <div>
          {quoteDetails.type === "conversation" ? (
            <>
              <button
                className="previous-button"
                onClick={() => {
                  setCurrentPosition(currentPosition - 1);
                }}
              >
                {"<"}
              </button>
              {`${currentPosition + 1}/${quoteDetails?.quote?.length}`}
              <button
                className="next-button"
                onClick={() => {
                  setCurrentPosition(currentPosition + 1);
                }}
              >
                {">"}
              </button>
            </>
          ) : (
            ""
          )}
        </div>
        <button
          className="confirm-button"
          onClick={() => updateQuote(quoteDetails["_id"], quote, quotedBy)}
        >
          Confirm
        </button>
      </div>
    </div>
  );
}
