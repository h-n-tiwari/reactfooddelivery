import RestaurantCard from "./RestaurantCard.js";
import resList from "../utils/mockData.js";
const Body = () => {

    return (
        <div className="body">
            {/* <div className="Search"> */}
                <div className="filter">
                    <button 
                    className="filter-btn"
                    onClick={() => {
                        console.log("Button Clicked");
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

					    {resList.map((restaurant) => (
						    <RestaurantCard key={restaurant.info.id} resData={restaurant} />
					    ))}
                    </div>
                </div>
        
        </div>
    );
};


export default Body;