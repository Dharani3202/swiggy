import ItemList from "./ItemList";
import { useState } from "react";
const RestrauntCategory=({data,showItems,setShowIndex})=>
{   
    console.log("abovedata")
    console.log(data);
    const handleClick=()=>
    {setShowIndex();}
    return(
<div>
    <div className="w-6/12 mx-auto my-6  bg-gray-100 shadow-lg p-4">
        <div className="flex justify-between cursor-pointer" onClick={handleClick}>
           <span className="font-bold text-lg">{data.title} ({data.MenuList.length})</span>
           <span >{"~"}</span>
        </div>
         <div>

            {showItems&&<ItemList props={data.MenuList}/>}
        </div>
    </div>
   
    
    
</div>
);}
export default RestrauntCategory;