import axios from "axios";
import dayjs from "dayjs";
import { useState, useEffect } from "react";
import "./Display.css";

export default function Display() {
  const [quoteDetails, setQuoteDetails] = useState([]);

  const [quote, setQuote] = useState("");
  const [quotedBy, setQuotedBy] = useState("");

  const [currentPosition, setCurrentPosition] = useState(0);

  useEffect(() => {
    const getQuote = async () => {
      const today = dayjs().toISOString().split("T")[0]; // Get today's date MM/dd/YYYY
      const yesterday = localStorage.getItem("lastDate");
      let savedQuote = localStorage.getItem("savedQuote");

      const keepQuote = today === yesterday;
      const savedQuoteExists = savedQuote !== null;

      if (keepQuote && savedQuoteExists) {
        savedQuote = JSON.parse(savedQuote);
        setQuoteDetails(savedQuote);

        if (savedQuote.type === "conversation") {
          setQuote(savedQuote.quote[0]);
          setQuotedBy(savedQuote.quotedBy[0]);
        } else if (savedQuote.type === "quote") {
          setQuote(savedQuote.quote);
          setQuotedBy(savedQuote.quotedBy);
        }
      } else {
        localStorage.setItem("lastDate", today);
        const response = await axios.get(
          `/api/quotes?lastQuote=${savedQuote ? savedQuote["_id"] : ""}`,
        );
        localStorage.setItem("savedQuote", JSON.stringify(response.data));
        const result = response.data;
        setQuoteDetails(result);

        if (result.type === "conversation") {
          setQuote(result.quote[0]);
          setQuotedBy(result.quotedBy[0]);
        } else if (result.type === "quote") {
          setQuote(result.quote);
          setQuotedBy(result.quotedBy);
        }
      }
    };
    getQuote();
  }, []);

  return (
    <div className="quote-display">
      <div className="today">
        Word of The Day: {dayjs().format("MMM D, YYYY")}
      </div>
      <div className="quote">
        <div className="quote-top">
          <img className="quote-icon" src="quote-open.svg" />
          {quoteDetails.type === "conversation" ? (
            <>
              <button
                className="previous-button"
                onClick={() => {
                  setCurrentPosition(currentPosition - 1);
                  setQuote(quoteDetails.quote[currentPosition - 1]);
                  setQuotedBy(quoteDetails.quotedBy[currentPosition - 1]);
                }}
              >
                {"<"}
              </button>
              {`${currentPosition + 1}/${quoteDetails?.quote?.length}`}
              <button
                className="next-button"
                onClick={() => {
                  setCurrentPosition(currentPosition + 1);
                  setQuote(quoteDetails.quote[currentPosition + 1]);
                  setQuotedBy(quoteDetails.quotedBy[currentPosition + 1]);
                }}
              >
                {">"}
              </button>
            </>
          ) : (
            ""
          )}
        </div>
        <div className="quote-middle">{quote}</div>
        <div className="quote-bottom">
          <img className="quote-icon" src="quote-close.svg" />
        </div>
      </div>
      <div className="quoted-by">{quotedBy}</div>
    </div>
  );
}
