// import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import useRestaurantMenu from "../utils/useRestaurantMenu.jsx";


const RestaurantMenu = () => {
  const { resId } = useParams();
//   const [resInfo, setResInfo] = useState(null);

  const resInfo = useRestaurantMenu(resId);

//   useEffect(() => {
//     //function
//     fetchMenu();
//   }, []);

  //Fetching the data
//   const fetchMenu = async () => {
//     const data = await fetch(MENU_URL + resId);
//     const json = await data.json();
//     setResInfo(json);
//   };

  if (resInfo === null) return <Shimmer />;

  console.log(resInfo?.cards[2]?.card?.card?.info)
  
  const { name, cuisines, costForTwoMessage, avgRating } =
    resInfo?.cards[2]?.card?.card?.info;

  const {itemCards} =
    resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[2]?.card
      ?.card || [];

    console.log(itemCards);

    // console.log(resInfo.data.cards[4].groupedCard.cardGroupMap.REGULAR.cards);

  return (
    <div className="menu">
      <h1>{name}</h1>
      <p>
        {cuisines.join(", ")} - {costForTwoMessage}
      </p>
      <h2>Menu</h2>
      <ul>
        {itemCards?.map((item) => (
          <li key={item.card.info.id}>
            {item.card.info.name} - {" Rs."}
            {item.card.info.price / 100 || item.card.info.defaultPrice / 100}
            <button className="">Add</button>
          </li>
        ))}
      </ul>
      {/* <RestaurantMenu />             // for multiple menu */}
    </div>
  );
};

export default RestaurantMenu;