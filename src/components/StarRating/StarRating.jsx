import React from "react";
import "./StarRating.css";

const StarRating = ({ nota, onChange, tamanho = "30px" }) => {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div
      className="star-container"
      style={{ "--star-size": tamanho }}
      aria-label={`Avaliação: ${nota} de 5`}
    >
      {stars.map((star) => {
        let starClass = "empty";

        if (star <= nota) {
          starClass = "filled";
        } else if (star - 0.5 === nota) {
          starClass = "half-filled";
        } else if (star - 1 < nota && nota < star) {
          starClass = "half-filled";
        }

        const isClickable = onChange ? "clickable" : "";

        return (
          <span
            key={star}
            className={`star ${starClass} ${isClickable}`}
            onClick={() => onChange && onChange(star)}
            role="img"
            aria-label={`${star} Estrela${star > 1 ? "s" : ""}`}
          >
            <i className="fi fi-sr-star"></i>
          </span>
        );
      })}
    </div>
  );
};

export default StarRating;