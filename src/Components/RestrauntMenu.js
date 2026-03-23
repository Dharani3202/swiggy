import { useState,useEffect } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import useRestrauntMenu from "../Utils/useRestrauntMenu";
import  {MENU_DATA}  from "../Utils/constants";
import RestrauntCategory from "./RestrauntCategory";

const RestrauntMenu=()=>{
    const [showItems,setShowItems]=useState(false);
    const [showIndex,setShowIndex]=useState(0);
    const {resId}=useParams();
    const resInfo = useRestrauntMenu(resId);
    const  categories=MENU_DATA.cards.cards.filter((res)=>{ return res.Card["@type"]==="ItemCategory";});
    //console.log("heheheheh");
    //console.log(filte);
    if(resInfo===null)
    {   console.log("Hello");
        return <Shimmer/>;  
    }
    return (
        <div className="text-center">
        <h1 className="font-bold my-6 text-2xl">{resInfo.RestrauntName}</h1>
        <h3 className="font-bold text-lg">{resInfo.MenuList.join(",")}</h3>
    
        {categories.map((categories,index) =>  (<RestrauntCategory key={categories.Card.key} data={categories.Card} showItems={index===showIndex ? true:false} 
        setShowIndex={()=>{setShowIndex(index)}}/>))}
    
        </div>
    );
}
export default RestrauntMenu;