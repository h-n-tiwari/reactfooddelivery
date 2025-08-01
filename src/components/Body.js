import RestaurantCard from "./RestaurantCard.js";
// import resList from "../utils/mockData.js";     // comnt. for line 5 
import {useState} from "react";                    // line 6
import resList from "../utils/mockData.js";        // line 9

// Never use useState outside of the component it i'll throw an error 
// const [filteredRestaurant, setFilteredRestaurant] = useState([]);

const Body = () => {

    // Local State Variables - Super Powerful Variable

    const [listOfRestaurants, setlistOfRestaurant] = useState(resList);
    const [filteredRestaurant, setFilteredRestaurant] = useState([]);

    const [searchText, setSearchText] = useState("");

    // Don't use useState hook inside the if else condition and function and for it'll create inconsistnecy in ur program and react doesn't like inconsistency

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

    return (
        <div className="body">
            {/* <div className="Search"> */}
                <div className="filter">
                    <button 
                    className="filter-btn"
                    onClick={() => {                         // onMouseOver

                        // Write Filter logic here

                        const filteredList = listOfRestaurants.filter(    // line 8
                            (res) => res.info.avgRating > 4
                        );

                        // console.log("Button Clicked");        // comnt. for line 5
                        // console.log(listOfRestaurants);       // comnt. for line 8

                        setlistOfRestaurant(filteredList);


                    }}
                    > 
                        Top Rated Restaurant 
                    </button>
                    <div className="res-container">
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
                        {listOfRestaurants.map((restaurant) => (                
						    <RestaurantCard key={restaurant.info.id} resData={restaurant} />
					    ))}
                    </div>
                </div>
        
        </div>
    );
};


export default Body;