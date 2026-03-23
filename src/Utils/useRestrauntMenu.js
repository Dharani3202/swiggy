import { useEffect,useState } from "react";
import { MENU_API,MENU_DATA } from "./constants";
const useRestrauntMenu=(resId)=>
{   const [resInfo,setResInfo]=useState(null);
    console.log(resId);
    useEffect(()=>{
       fetchMenu();
    },[]);
    const fetchMenu=async()=>{
        const data=await fetch(MENU_API); 
        //console.log(data);
        console.log(MENU_DATA);
  
        const  filteredList=MENU_DATA.cards.cards.filter((res)=>{ return res.Card["@type"]==="Menu";});
        console.log(filteredList[0].Card);
        setResInfo(filteredList[0].Card);
    }
    return resInfo;
    
}
export default useRestrauntMenu;