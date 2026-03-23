import User from "./User";
import UserClass from "./UserClass";
import { Component } from "react";
import UserContext from "../Utils/UserContext";
class About extends Component
{
    constructor()
    {   super();
       // console.log("Parent Constructor");
    }
    componentDidMount()
    {
        //console.log("Parent componentDidMount rendered");
    }
    render()
    {
        return (
<div id="about">
<h1>About page</h1>
<h2>This is namste react course</h2>
<User name={"Dharani inside function"}/>
<UserClass name={"Dharani inside class"} location={"Kurnool"} child={"First"}/>
</div>
    );
    }
}
/*const About=()=>{
    return (
<div id="about">
<h1>About page</h1>
<h2>This is namste react course</h2>
<User name={"Dharani inside function"}/>
<UserClass name={"Dharani inside class"} location={"Kurnool"}/>
</div>
    );
}*/
export default About;