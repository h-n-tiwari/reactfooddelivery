import RestaurantCard from "./RestaurantCard.jsx";
// import { withPromotedLabel } from "./RestaurantCard.jsx";  
// import resList from "../utils/mockData.jsx";     // comnt. for line 5
import { useEffect, useState } from "react"; // line 6
// import resList from "../utils/mockData.jsx"; // line 9
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus.jsx";
import Shimmer from "./Shimmer.jsx";
// Never use useState outside of the component it i'll throw an error
// const [filteredRestaurant, setFilteredRestaurant] = useState([]);

const Body = () => {
  // Local State Variables - Super Powerful Variable

  const [listOfRestaurants, setlistOfRestaurant] = useState([]);
  const [filteredRestaurant, setFilteredRestaurant] = useState([]);

  const [searchText, setSearchText] = useState("");

  // const RestaurantCardPromoted = withPromotedLabel(RestaurantCard);

  // Don't use useState hook inside the if else condition and function and for it'll create inconsistnecy in ur program and react doesn't like inconsistency
  // Whenever state variables update, react triggers a reconciliation cycle(re-renders the component)
  // console.log("Body Rendered");
  console.log(listOfRestaurants);

  useEffect(() => {
    console.log("body effect")
    fetchData();
  },[]);

  const fetchData = async () => {
        const data = await fetch(
      "https://cors-handlers.vercel.app/api/?url=https%3A%2F%2Fwww.swiggy.com%2Fdapi%2Frestaurants%2Flist%2Fv5%3Flat%3D18.9581934%26lng%3D72.8320729%26is-seo-homepage-enabled%3Dtrue%26page_type%3DDESKTOP_WEB_LISTING"
    );

    const json = await data.json();
    const resData = json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants || []

    // Optional Chaining

    setlistOfRestaurant(resData);
    setFilteredRestaurant(resData);

  };

  const onlineStatus = useOnlineStatus();

  if (onlineStatus === false) 
    return (
      <h1> 
        Looks Like you're offline!! Please check your internet connection
      </h1>

    );
  // comnt for line 4

  //     {
  // 	    info: {
  // 		id: "74453",
  // 		name: "KFC",
  // 		cloudinaryImageId: "bz9zkh2aqywjhpankb07",
  //         cuisines: ["Burgers", "Biryani", "American", "Snacks", "Fast Food"],
  // 		costForTwo: 40000,
  // 		deliveryTime: 45,
  // 		avgRating: "4.0",
  // 	    },
  //     },

  //     {
  // 	    info: {
  // 		    id: "74452",
  // 		    name: "Domino's Pizza",
  // 		    cloudinaryImageId: "bz9zkh2aqywjhpankb07",
  //             cuisines: ["Burgers", "Biryani", "American", "Snacks", "Fast Food"],
  // 		    costForTwo: 40000,
  // 		    deliveryTime: 45,
  // 		    avgRating: "4.7",
  // 	    },
  //     },

  //     {
  // 	    info: {
  // 		    id: "74451",
  // 		    name: "MCD",
  // 		    cloudinaryImageId: "bz9zkh2aqywjhpankb07",
  //             cuisines: ["Burgers", "Biryani", "American", "Snacks", "Fast Food"],
  // 		    costForTwo: 40000,
  // 		    deliveryTime: 45,
  // 		    avgRating: "4.2",
  // 	    },
  //     },
  // ]);

  // Normal JS Variables

  // let listOfRestaurants = null;

  // Normal JS Variables

  // comnt for line 8

  // let listOfRestaurantsJS = 	[

  //     // copy from mockdata.js
  //     {
  // 	    info: {
  // 		id: "74453",
  // 		name: "KFC",
  // 		cloudinaryImageId: "bz9zkh2aqywjhpankb07",
  //         cuisines: ["Burgers", "Biryani", "American", "Snacks", "Fast Food"],
  // 		costForTwo: 40000,
  // 		deliveryTime: 45,
  // 		avgRating: "4.0",
  // 	    },
  //     },

  //     {
  // 	    info: {
  // 		    id: "74452",
  // 		    name: "Domino's Pizza",
  // 		    cloudinaryImageId: "bz9zkh2aqywjhpankb07",
  //             cuisines: ["Burgers", "Biryani", "American", "Snacks", "Fast Food"],
  // 		    costForTwo: 40000,
  // 		    deliveryTime: 45,
  // 		    avgRating: "4.7",
  // 	    },
  //     },

  //     {
  // 	    info: {
  // 		    id: "74451",
  // 		    name: "MCD",
  // 		    cloudinaryImageId: "bz9zkh2aqywjhpankb07",
  //             cuisines: ["Burgers", "Biryani", "American", "Snacks", "Fast Food"],
  // 		    costForTwo: 40000,
  // 		    deliveryTime: 45,
  // 		    avgRating: "4.2",
  // 	    },
  //     },
  // ];


  return listOfRestaurants?.length === 0 ? (
    <Shimmer />
  ) : (
    // <div className="body">
    <div className="px-4 md:px-16 py-4 md:py-8 bg-gray-50 min-h-screen">
      {/* <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 mb-10 justify-center"> */}
      <div className="flex flex-col sm:flex-col sm:items-center gap-4 sm:gap-6 mb-10 justify-center">
        <input
          type="text"
          placeholder="Search for restaurant, cuisine"
          className="border border-gray-300 px-4 py-2 rounded-2xl w-full sm:w-64 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-black-50 hover:scale-96 hover:bg-gray-100"
          value={searchText}
          onChange={(e) => {
            setSearchText(e.target.value);
          }}
        
        />
      {/* </div> */}
      {/* <div className="filter"> */}
        <button 
          className="mask-cover bg-red-500 hover:bg-red-600 text-white rounded-xl px-5 p2 text-sm shadow-md cursor-pointer hover:scale-92"
          onClick={() => {
            const filtered = listOfRestaurants.filter((res) =>
              res.info.name.toLowerCase().include(searchText.toLowerCase())
            );
            setFilteredRestaurant(filtered);
            setSearchText("");
          }}
        >
          Search
        </button>
        <button
          // className="filter-btn"
          className="bg-green-400 hover:bg-green-500 text-white rounded-xl px-5 py-2 text-sm shadow-md cursor-pointer hover:scale-92"
          onClick={() => {
            // onMouseOver

            // Write Filter logic here

            const filteredList = listOfRestaurants.filter(
              // line 8
              (res) => res.info.avgRating > 4.3
            );

            // console.log("Button Clicked");        // comnt. for line 5
            // console.log(listOfRestaurants);       // comnt. for line 8

            setlistOfRestaurant(filteredList);
          
          }}
        >
          Top Rated Restaurant
        </button>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"> {/*res-container*/}
          {/* <RestaurantCard 
                            resName="McDonald's"
                            cuisine="American Burger"
                        /> */}
          {/* <RestaurantCard
                            resName="KFC"
                            cuisine="Burger"
                        /> */}
          {/* <RestaurantCard/> */}

          {/* {resList?.map((res,idx)=>(
			                <React.Fragment key={idx}>				
				            <RestaurantCard resData={res} />
			                </React.Fragment>
		                ))} */}

          {/* {resList.map((restaurant) => (            comnt. for line 5 */}
          {listOfRestaurants?.map((restaurant) => (
            <Link
              key={restaurant.info.id}
              to={"/restaurants/" + restaurant.info.id}
            >
              {/** if the restaurant is promoted then add a promoted label to it */ }
              {/* {
                restaurant.data.promoted ? 
                <RestaurantCardPromoted resData={restaurant}/> 
                :  */}
                {<RestaurantCard resData={restaurant} />
              }
              
            </Link>
          ))}
                  {/* {(filteredRestaurant?.length ? filteredRestaurant : listOfRestaurants)?.map((restaurant) => (
  <Link
    key={restaurant?.info?.id}
    to={`/restaurants/${restaurant?.info?.id}`}
  >
    {restaurant?.data?.promoted ? (
      <RestaurantCardPromoted resData={restaurant} />
    ) : (
      <RestaurantCard resData={restaurant} />
    )}
  </Link>
))} */}
        </div>
      </div>
    </div>
  );
};

export default Body;
