import React, { useEffect, useRef, useState } from "react";
import "./TitileCards.css";
import { Link } from "react-router-dom";

const TitileCards = ({ title, category }) => {
  const [aipData, setAipData] = useState([]);
  const cardsRef = useRef();

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiNWNkODE0ZmJhMmI1ZGNhM2I1N2FkM2M4MWUxNGFkYyIsIm5iZiI6MTc2MzE3OTAxNi44OTc5OTk4LCJzdWIiOiI2OTE3ZmEwODJmOTY0OWI1MGE0Y2ExZjAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.pdi66ZZdaNECpKcN1HdRDJNIL_JS5BQBKUHX3CzRvOk",
    },
  };

  const handleWheel = (e) => {
    e.preventDefault();
    if (cardsRef.current) {
      cardsRef.current.scrollLeft += e.deltaY;
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${
            category ? category : "now_playing"
          }?language=en-US&page=1`,
          options
        );
        const data = await response.json();
        setAipData(data.results || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();

    const cardsContainer = cardsRef.current;
    if (cardsContainer) {
      cardsContainer.addEventListener("wheel", handleWheel);
    }

    return () => {
      if (cardsContainer) {
        cardsContainer.removeEventListener("wheel", handleWheel);
      }
    };
  }, [category]);

  return (
    <div className="titile-cards">
      <h2>{title ? title : "Popular on Netflix"}</h2>

      <div className="card-list" ref={cardsRef}>
        {aipData.map((card, index) => (
          <Link to={`/player/${card.id}`} className="card" key={index}>
            {card.backdrop_path ? (
              <img
                src={`https://image.tmdb.org/t/p/w500/${card.backdrop_path}`}
                alt={card.original_title}
              />
            ) : (
              <div className="no-image">No Image</div>
            )}
            <p>{card.original_title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TitileCards;
