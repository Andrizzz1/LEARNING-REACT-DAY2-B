import React from "react";
import ReactDOM from "react-dom";

const fname = "Andrei";
const lname = "Mandapat";
const LuckyNumber = 15;
ReactDOM.render(
  <div>
    <h1>Hello {fname + " " + lname}</h1>
    <p>Your Lucky number is {LuckyNumber}</p>
  </div>,
  document.getElementById("root")
);
