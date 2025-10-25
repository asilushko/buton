import React from "react";
import "./Button.css";

function Button({ text, myFunction }) {
  return (
    <button onClick={myFunction} className={text.toLowerCase()}>
      {text}
    </button>
  );
}

export default Button;
