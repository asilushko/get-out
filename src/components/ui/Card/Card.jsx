import React from "react";

function Card({ text, children }) {
  return (
    <div>
      <p>{text}</p>
      {children}
    </div>
  );
}

export default Card;
