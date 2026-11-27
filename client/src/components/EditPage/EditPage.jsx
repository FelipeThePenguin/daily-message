import { useState, useEffect } from "react";
import axios from "axios";
import QuoteEdit from "./QuoteEdit";
import "./EditPage.css";

export default function EditPage() {
  const [data, setData] = useState();
  const [currentData, setCurrentData] = useState();

  const [quoteInput, setQuoteInput] = useState("");
  const [quotedByInput, setQuotedByInput] = useState("");

  const loadQuotes = async () => {
    const response = await axios.get("/api/quotes/quoteList");
    setData(response.data);
    setCurrentData(response.data);
  };

  const updateQuote = async (id, quote, quotedBy) => {
    const response = await axios.put(`/api/quotes/${id}`, {
      quote,
      quotedBy,
    });
    console.log(response.data);
    await loadQuotes();
  };

  const deleteQuote = async (id) => {
    const response = await axios.delete(`/api/quotes/${id}`);
    console.log(response.data);
    await loadQuotes();
  };

  useEffect(() => {
    const getQuotes = async () => {
      await loadQuotes();
    };
    getQuotes();
  }, []);

  return (
    <div className="quote-list">
      <div className="filter-quote-list">
        <div className="filter-quote-list-top">
          <input
            value={quoteInput}
            onChange={(e) => setQuoteInput(e.target.value)}
            placeholder="Quote"
          ></input>
          <input
            value={quotedByInput}
            onChange={(e) => setQuotedByInput(e.target.value)}
            placeholder="Quoted By"
          ></input>
        </div>
        <div className="filter-quote-list-bottom">
          <button
          className="main-button"
            onClick={() => {
              setCurrentData(data);
              setQuoteInput("");
              setQuotedByInput("");
            }}
          >
            Reset Filter
          </button>
          <button
            className="main-button"
            onClick={() =>
              setCurrentData(
                currentData.filter((quoteDetails) => {
                  if (quoteDetails.type === "quote") {
                    return (
                      quoteDetails.quote.toLowerCase().includes(quoteInput) &&
                      quoteDetails.quotedBy
                        .toLowerCase()
                        .includes(quotedByInput)
                    );
                  } else if (quoteDetails.type === "conversation") {
                    return (
                      quoteDetails.quote.find((item) => {
                        return item.toLowerCase().includes(quoteInput);
                      }) &&
                      quoteDetails.quotedBy.find((item) => {
                        return item.toLowerCase().includes(quotedByInput);
                      })
                    );
                  }
                }),
              )
            }
          >
            Search
          </button>
        </div>
      </div>
      <div className="quote-list-container">
        {currentData &&
          currentData.map((quoteDetails) => {
            return (
              <QuoteEdit
                key={quoteDetails["_id"]}
                quoteDetails={quoteDetails}
                deleteQuote={deleteQuote}
                updateQuote={updateQuote}
              />
            );
          })}
      </div>
    </div>
  );
}
