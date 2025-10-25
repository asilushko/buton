import "./App.css";
import Button from "./components/button/button";


function App() {
  const changeRed = () => {
    document.querySelector("body").style.backgroundColor = "red";
  };

  const changeGreen = () => {
    document.querySelector("body").style.backgroundColor = "green";
  };

  const changeBlue = () => {
    document.querySelector("body").style.backgroundColor = "blue";
  };

  const changeBlack = () => {
    document.querySelector("body").style.backgroundColor = "black";
  };

  const changeRandom = () => {
    const randomColor = `#${Math.floor(Math.random() * 16777215).toString(16)}`;
    document.querySelector("body").style.backgroundColor = randomColor;
  };

  return (
    <div className="btn-parent">
      <Button text={"Red"} myFunction={changeRed} />
      <Button text={"Green"} myFunction={changeGreen} />
      <Button text={"Blue"} myFunction={changeBlue} />
      <Button text={"Black"} myFunction={changeBlack} />
      <Button text={"RandomColor"} myFunction={changeRandom} />
    </div>
  );
}




export default App
