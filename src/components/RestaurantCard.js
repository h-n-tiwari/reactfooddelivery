import { CDN_URL } from "../utils/constants";

const RestaurantCard = (props) => {
  // const RestaurantCard = (resName, cuisine) => {   // u can do it like also this is just JS not React
  // console.log(props);          // When u ve to dynamically passing some data to a comoponent u pass an as a props.
  // the 1 bracket is telling that their is some piece of js inside it and the 2 bracket is a js object
  const { resData } = props;
  const { name,cuisines,avgRating,minDeliveryTime,maxDeliveryTime,locality,cloudinaryImageId,costForTwo } = resData?.info;
//   const img  = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/";
  
  return (
    <div className="res-card" style={{ backgroundColor: "#f0f0f0" }}>
      <img
        className="res-logo"
        alt="res-logo"
        src={CDN_URL + cloudinaryImageId}
      />
      <div className="text-card">
        {/* <h3 className="text-head1">{props.name}</h3> */}
        <h3 className="text-head1">{name}</h3>
        <h4 className="text-head2">{cuisines}</h4>
        {/* <h3 className="text-head1">{resName}</h3>
                <h4 className="text-head2">{cuisine}</h4> */}
        <h4 className="text-head3">{avgRating}</h4>
        <h4 className="text-head4">{minDeliveryTime}-{maxDeliveryTime} min</h4>
        <h4 className="text-head5">{locality}</h4>
		    <h4 className="text-head6">{costForTwo / 100} FOR TWO </h4>
      </div>
    </div>
  );
};



export default RestaurantCard;