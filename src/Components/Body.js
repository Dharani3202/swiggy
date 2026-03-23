import restrauntList from "../Utils/mockData";
import RestrauntCard,{withPromotedLabel} from "./RestrauntCard";
import {useState,useEffect} from "react";
import { Link } from "react-router-dom";
import Shimmer from "./Shimmer";
import useOnlineStatus from "../Utils/useOnlineStatus";
const Body=()=>
{

  const [listOfRestraunts,setListOfRestraunts]=useState([]);
  const [searchText,setsearchText]=useState("");
  const [filteredRestraunt,setFilteredRestraunt]=useState([]);
  const RestrauntCardPromoted=withPromotedLabel(RestrauntCard);
 useEffect(()=>{fetchData()},[]);
 const fetchData= async ()=>{
    const data=await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.38430&lng=78.45830&collection=80440&tags=layout_CCS_Idli&sortBy=&filters=&type=rcv2&offset=0&page_type=null");
    const json=await data.json();
    console.log(json);
    const filterRestraunts=json.data.cards.filter(res=>res.card.card["@type"]=="type.googleapis.com/swiggy.presentation.food.v2.Restaurant")
    console.log(filterRestraunts);
    setListOfRestraunts(filterRestraunts);
    setFilteredRestraunt(filterRestraunts);
    //console.log(listOfRestraunts[0].card.card.info.name);
 }
const OnlineStatus=useOnlineStatus();
if(OnlineStatus===false)
{
  return <h1>No internetttt!!!</h1>;
}
 if(listOfRestraunts.length===0)
 {
    return <Shimmer/>;
 }

 return(<div className="Body">
          <div className="filter flex">
            <div className="search m-4 p-4">
            <input type="text" className="search-box border border-solid border-black" value={searchText}
            onChange={(e)=>{setsearchText(e.target.value);}}/>
            <button className="px-4 py-1.5 bg-green-100 m-4  border-solid border-black rounded-lg"
            onClick={
                ()=>{//console.log(searchText);
                    
                     const filteredRestraunt=listOfRestraunts.filter((res)=>
                        res.card.card.info.name.toLowerCase().includes(searchText.toLowerCase()));
                         setFilteredRestraunt(filteredRestraunt);
                }}>Search</button>
            </div>
            <div className="m-4 p-4 flex items-center">
            <button className="filter-btn px-4 py-1.5 bg-gray-100 rounded-lg" onClick={()=>{
              const  filteredList=listOfRestraunts.filter((res)=>{ return res.card.card.avgRating>4;});
              //console.log(filteredList);
              setListOfRestraunts(filteredList);
            }}> Top Rated Restruants</button>
            </div>
            </div>
 
          <div className="flex flex-wrap">
              {filteredRestraunt.map((rlo)=>{return <Link key={rlo.card.card.info.id} to={"/restraunts/"+rlo.card.card.info.id}>
              {rlo.card.card.info.promoted?(<RestrauntCardPromoted resData={rlo.card.card.info}/>):(<RestrauntCard resData={rlo.card.card.info}/>)}
              </Link>})}
            
        </div>  
        </div>);
};
export default Body;