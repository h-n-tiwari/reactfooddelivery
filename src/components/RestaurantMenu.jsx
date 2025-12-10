// import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import useRestaurantMenu from "../utils/useRestaurantMenu.jsx";
import RestaurantCategory from "./RestaurantCategory.jsx";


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
  // a.toUpperString

  console.log("resInfo : ",resInfo)

  // console.log("resInfo data : ",resInfo?.cards[2]?.card?.card?.info)

  if (resInfo === undefined) return <h1>Restaurant Not Found</h1>;


  
  const { name, cuisines, costForTwoMessage, avgRating } =
    resInfo?.cards[2]?.card?.card?.info;

  const {itemCards} =
    resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[2]?.card
      ?.card || [];

    const categories = resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter((c) => c.card?.["card"]?.["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory" );        // In js @type is not allowed so we use ["@type"] we can also wrap ["card"]?

    // console.log(categories);


  return (
    <div className="text-center">
      <h1 className="font-bold my-6 text-2xl">{name}</h1>
      <p className="font-bold text-lg">
        {cuisines.join(", ")} - {costForTwoMessage}
      </p>

      {/* categories accordions*/}
      {categories.map((category) => (
        <RestaurantCategory data={category?.card?.card}/>
      ))}

      {/* <h2>Menu</h2>
      <ul>
        {itemCards?.map((item) => (
          <li key={item.card.info.id}>
            {item.card.info.name} - {" Rs."}
            {item.card.info.price / 100 || item.card.info.defaultPrice / 100}
            <button className="">Add</button>
          </li>
        ))}
      </ul> */}
      {/* <RestaurantMenu />             // for multiple menu */}
    </div>
  );
};

export default RestaurantMenu;