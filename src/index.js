/*import React from "react";
import ReactDOM from "react-dom/client";
/*

<h1>Hello World</h1>
const heading=React.createElement("h1",{},"Hello World");
const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);
*/

/****
 * <div id="Parent">
 * <div id="Children">
 * <h1>Hi this is h1</h1>
 * </div>
 * </div>
 * 
 * 
 * 
 * 
 * 
 * 
 *

const Parent=React.createElement("div",{id:"Parent"},
    React.createElement("div",{id:"Child"},
        React.createElement("h1",{},"Hi this is h1 tag")
));
const root=ReactDOM.createRoot(document.getElementById("root"));
console.log(Parent);
root.render(Parent);
*/

/****
 * <div id="Parent">
 * <div id="Children">
 * <h1>Hi this is h1</h1>
 * <h2>Hi this is h2</h2>
 * </div>
 * </div>
 * 
 * 
 * 
 * 
 * 
 * 
 *

const Parent=React.createElement(
    "div",
    {id:"Parent"},
    React.createElement("div",{id:"Child"},[
        React.createElement("h1",{},"Hi this is h1 tag"),
        React.createElement("h2",{},"Hi this is h2 tag")
    ])
);
const root=ReactDOM.createRoot(document.getElementById("root"));
console.log(Parent);
root.render(Parent);
*/

/****
 * <div id="Parent">
 * 
 * <div id="Children1">
 * <h1>Hi this is h1</h1>
 * <h2>Hi this is h2</h2>
 * 
 * </div><div id="Children2">
 * <h1>Hi this is h1</h1>
 * <h2>Hi this is h2</h2>
 * 
 * </div>
 * 
 * </div>
 * 
 * 
 * 
 * 
 * 
 * 
 */

/*const Parent=React.createElement(
    "div",
    {id:"Parent"},[
    React.createElement("div",{id:"Child1"},[
        React.createElement("h1",{},"Hi this is h1 tag"),
        React.createElement("h2",{},"Hi this is h2 tag")
]),
React.createElement("div",{id:"Child2"},[
        React.createElement("h1",{},"Hi this is h1 tag"),
        React.createElement("h2",{},"Hi this is h2 tag")
    ])]
);
const root=ReactDOM.createRoot(document.getElementById("root"));
console.log(Parent);
root.render(Parent);
*/

/*
For single line
const jsxheading=<h1 id="Heading">Hello World</h1>
root.render(jsxheading);
*/


/*
For multiple lines
const jsxheading=(<h1 id="Heading">Hello World
                   </h1>);
root.render(jsxHeading)
*/

/*  FUNCTIONAL COMPONENT
const JsxComponent=()=>{return (
<div id="container"><h1 id="heading">Hello World</h1></div>)}
const root=ReactDOM.createRoot(document.getElementById("root"));

root.render(<JsxComponent/>);
*/

/*
COMPONENT COMPOSITION: A component inside another component
const Title=()=>{return <h1 id="title">Title</h1>}
const JsxComponent=()=>{return (
<div id="container"><Title/><h1 id="heading">Hello World</h1></div>)}
const root=ReactDOM.createRoot(document.getElementById("root"));

root.render(<JsxComponent/>);
*/