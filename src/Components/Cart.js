import { useDispatch, useSelector } from "react-redux";
import ItemList from "./ItemList";
import { clearCart } from "../Utils/cartSlice";
const Cart=()=>
{
    const cartItems=useSelector((store)=>store.cart.items)
    console.log(cartItems);
    const dispatch=useDispatch();
    const handleClearCart=()=>
        {
            dispatch(clearCart());
        };
    return (
       <div className="text-center m-10 p-10">
        <h1 className="text-xl font-bold">
            Cart
        </h1>
         <div className="w-6/12 m-auto">     
        {cartItems.map((cartItems)=>( <div key={cartItems.itemKey} className="p-2 m-2  border-gray-200 border-b-2 text-left flex justify-between">
                                      <div>
                                        <h1>{cartItems.itemName}</h1> 
                                        <h1>- ₹ {cartItems.itemPrice}</h1>
                                        <p className="text-xs">{cartItems.itemDescription}</p>
                                        </div>
                                        
                                      <div className="p-4"> 
                                        <div className="absolute  rounded-lg" >
                                        <button className=" bg-white shadow-lg m-auto" onClick={()=>{handleAddItem(MenuList)}}>Add +</button>
                                         </div>
                                         <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/FOOD_CATALOG/IMAGES/CMS/2025/9/4/a3c6d798-37c1-4ee4-97a8-1672f62f71c5_21d213b4-c29c-47f4-8be6-040254c03a04.jpg" className="w-20"/>
                                        </div>
                                        
                                        </div>))}
            <button className="p-2 m-2 bg-black text-white rounded-lg" onClick={handleClearCart}>Clear Cart</button>
            {cartItems.length===0 && <h1>Your cart is empty please add items to the cart</h1>}
          </div>
        </div>
    );
}
export default Cart;