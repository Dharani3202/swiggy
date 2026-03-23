import { CDN_URL } from "../Utils/constants";
const RestrauntCard=(props)=>
{  const {name,cuisines,avgRating,costForTwo,sla,cloudinaryImageId}=props.resData;
  //console.log(name);
  return(
    <div className="RestrauntCard m-4 p-4 w-[250px] bg-gray-100 rounded-lg hover:bg-gray-400">
      <img className="RestrauntLogo rounded-lg h-40 w-[100%]" src={CDN_URL+cloudinaryImageId}/>
      <h2 className="font-bold py-4">{name}</h2>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{avgRating} stars</h4>
      <h4>{costForTwo}</h4>
      <h4>{sla.deliveryTime} Minutes</h4>
    </div>
  )
};
export const withPromotedLabel=(RestrauntCard)=>{
return (props)=>{
  return (
    <div>
    <label>Promoted</label>
    <RestrauntCard {...props}/>
    </div>
    
  );
}
}
export default RestrauntCard;
