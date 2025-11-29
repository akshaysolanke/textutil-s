import React from 'react'
import { useState } from 'react'

const Textutil = (props) => {

const [Text, setText] = useState("")

// for uppercase logic
const handleUpClick = () =>{
    let newText = Text.toLocaleUpperCase();
    setText(newText)
}

// for clear text logic

const handleClearClick =()=>{
  let newText = ' '
  setText(newText)
}
// for lowercase logic
const handleLoClick=()=>{
  let newText = Text.toLowerCase()
  setText(newText)
}

// for copy text to clipboard.
const handleCopy=()=>{
    let copyText = document.getElementById("myBox")
    copyText.select();
    navigator.clipboard.writeText(copyText.value)
    // .then(()=>{
    //   alert("copied!")
    // })
    // .catch((err)=>{
    //   alert("failed to copy",err);
    // });
};

// Remove Extra Spaces.
const handleRemove = ()=>{
  let newText = Text.split(/[ ]+/);
  setText(newText.join(" "))
}
// This logic is mandatory when we want give the input for any state.
const handleOnChange = (event) =>{
    setText(event.target.value)
}
  return (
    <>
    <div className="container">
      <h1>{props.heading}</h1>
      <div className="mb-3">
      <textarea className="form-control" value={Text} onChange={handleOnChange} id="myBox" rows={8}></textarea>
      </div>
      <button disabled={Text.length===0} className='btn btn-primary m-1' onClick={handleUpClick}>covert to uppercase</button>
      <button disabled={Text.length===0} className='btn btn-primary m-1' onClick={handleLoClick}>covert to lowercase</button>
      <button disabled={Text.length===0} className='btn btn-primary m-1' onClick={handleClearClick}>clear text</button>
      <button disabled={Text.length===0} className='btn btn-primary m-1' onClick={handleCopy}>Copy text</button>
      <button disabled={Text.length===0} className='btn btn-primary m-1' onClick={handleRemove}>Remove Extra Spaces</button>
    </div>
    <div className="container my-4">
      <h4>Your Text Summary is here..</h4>
      <p>Your text contains {Text.split(" ").filter((element)=>{return element.length!==0}).length} words and {Text.length} characters.</p>
      <p>{0.008*Text.split(" ").filter((element)=>{return element.length!==0}).length} time takes to read.</p>
      <p>{Text.split(/\r\n|\r|\n/).filter((element)=>{return element.length!==0}).length} Lines</p>
      <h4>preview</h4>
      <p>{Text.length>0?Text:"Enter text to preview"}</p>
    </div>
    </>
  )
}

export default Textutil