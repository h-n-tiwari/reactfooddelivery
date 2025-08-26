import { CDN_URL } from "../utils/constants.jsx";

const RestaurantCard = (props) => {
  // const RestaurantCard = (resName, cuisine) => {   // u can do it like also this is just JS not React
  // console.log(props);          // When u ve to dynamically passing some data to a comoponent u pass an as a props.
  // the 1 bracket is telling that their is some piece of js inside it and the 2 bracket is a js object
  const { resData } = props;
  const { name,cuisines,avgRating,minDeliveryTime,maxDeliveryTime,locality,cloudinaryImageId,costForTwo } = resData?.info;
//   const img  = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/";
  
  return (
    <div className="overflow-hidden w-[250px] bg-yellow-30 hover:bg-gray-200 rounded-2xl m-4 p-4 shadow hover:shadow-lg transition h-120 flex flex-col justify-between transform hover:scale-92" >  {/*style={{ backgroundColor: "#f0f0f0" }}*/} {/* for making dynamic u can also w-[200px] instead of usein w-52}*/}
      <img
        className="rounded-2xl w-full h-500" //res-logo
        alt="res-logo"
        src={CDN_URL + cloudinaryImageId}
      />
      <div className="text-card">
        {/* <h3 className="text-head1">{props.name}</h3> */}
        <h3 className="font-bold text-2xl py-4">{name}</h3>
        <h4 className="font-semibold text-sl text-gray-800">{cuisines}</h4>
        {/* <h3 className="text-head1">{resName}</h3>
                <h4 className="text-head2">{cuisine}</h4> */}
        <h4 className="text-sl mt-0.5">⭐ {avgRating} </h4>
        <h4 className="overflow-hidden text-sl text-gray-500">10-20 min.</h4>  {minDeliveryTime}-{maxDeliveryTime}
        <h4 className="overflow-hidden text-sl text-gray-500">{locality}</h4>
		    <h4 className="overflow-hidden text-sl text-gray-800">{costForTwo / 100} FOR TWO </h4>
      </div>
    </div>
  );
};

// Higher Order Components

// Input - RestaurantCard ==> RestaurantCardPromoted

// export const withPromotedLabel = (RestaurantCard) => {
//   return (props) => {
//     return (
//       <div>
//         <label className="absolute bg-black text-whit m-2 p-2 rounded-lg">Promoted</label>
//         <RestaurantCard {...props}/>
//       </div>
//     );
//   };
// }

export default RestaurantCard;