import { useDispatch } from "react-redux";
import { addItem } from "../Utils/cartSlice";
const ItemList=(MenuList)=>
{   console.log(MenuList);
    console.log("Inside fn");
    const dispatch=useDispatch();
    const handleAddItem=(MenuList)=>
    {    
         dispatch(addItem(MenuList));
    };
    return(
          <div >     
        {MenuList.props.map((MenuList)=>( <div key={MenuList.itemKey} className="p-2 m-2  border-gray-200 border-b-2 text-left flex justify-between">
                                      <div>
                                        <h1>{MenuList.itemName}</h1> 
                                        <h1>- ₹ {MenuList.itemPrice}</h1>
                                        <p className="text-xs">{MenuList.itemDescription}</p>
                                        </div>
                                        
                                      <div className="p-4"> 
                                        <div className="absolute  rounded-lg" >
                                        <button className=" bg-white shadow-lg m-auto" onClick={()=>{handleAddItem(MenuList)}}>Add +</button>
                                         </div>
                                         <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/FOOD_CATALOG/IMAGES/CMS/2025/9/4/a3c6d798-37c1-4ee4-97a8-1672f62f71c5_21d213b4-c29c-47f4-8be6-040254c03a04.jpg" className="w-20"/>
                                        </div>
                                        
                                        </div>))}
          </div>
    );
}
export default ItemList;