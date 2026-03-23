import { LOGO_URL } from "../Utils/constants";
import {useState,useContext} from "react";
import { Link } from "react-router-dom";
import UserContext from "../Utils/UserContext";
import { useSelector } from "react-redux";

const Header=()=>
{    
  const [btnNameReact,setbtnName]=useState("Login");
  const {loggedInUser}=useContext(UserContext);
  const cartItems=useSelector((store)=>store.cart.items);
  return (<div className="flex justify-between bg-pink-50 shadow-lg m-2">
    <div className="Logo-Container">
         <img className="w-56" src={LOGO_URL}/>
    </div>
    <div className="flex items-center">
      <ul className="flex p-4 m-4 ">
        <li className="px-5"><Link to="/">Home</Link></li>
        <li className="px-5"><Link to="/about">About Us</Link></li>
        <li className="px-5"><Link to="/grocery">Grocery</Link></li>
        <li className="px-5"><Link to="/contact">Contact Us</Link></li>
        <li className="px-5 font-bold text-xl"><Link to="/cart">Cart ({cartItems.length} items)</Link></li>
        <button className="login"
        onClick={()=>{ btnNameReact==="Login"?setbtnName("Logout"):setbtnName("Login");}}>{btnNameReact}</button>
        <li className="px-5">{loggedInUser}</li>

      </ul>
    </div>
  </div>);
};

export default Header;