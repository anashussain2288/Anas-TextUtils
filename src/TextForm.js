import { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState('Enter text here');

  const handleUPClick = () => {
    console.log("uppercase was clicked: " + text);
    let newText = text.toUpperCase();
    setText(newText); 
  };

  const handleOnchange = (event) => {
    console.log("on change");
    setText(event.target.value);
  };


    const CleartextClick = () => {
    let newText = ''
    setText(newText);  
  };

  return (
    <>
    <div className="container">
      <h1>{props.heading}</h1>
      <div className="mb-3">
        <textarea className="form-control1" value={text} onChange={handleOnchange} id="myBox" rows="8"></textarea>
      </div>
      <button className="btn btn-primary mx-2" onClick={handleUPClick}>
        Convert to Uppercase
      </button>

      <button className="btn btn-primary mx-2" onClick={CleartextClick}>
        Clear text
      </button>

    </div>
    <div className="container my-2">
      <h1>your text summary</h1>
      <p>{text.split(" ").length} words and {text.length} characters</p>
    </div>
    </>
  );
}
