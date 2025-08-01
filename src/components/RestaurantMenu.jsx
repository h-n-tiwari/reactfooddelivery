import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
 
const RestaurantMenu = () => {

    const [resInfo, setResInfo] = useState(null);

    useEffect(() => {
        fetchMenu();
    }, []);

    const fetchMenu = async () => {
        const data = await fetch(
            "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=18.9581934&lng=72.8320729&restaurantId=313246&catalog_qa=undefined&query=Pizza&submitAction=ENTER"

        );

        const json = await data.json();

        console.log(json);
        setResInfo(json.data);

    };

    if(resInfo === null) return <Shimmer />;

    const {name, cuisins, costForTwoMessage} = 
        resInfo?.cards[2]?.card?.card?.info;

        const {itemCards} = 
            resInfo?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[2]?.card?.card || [];

    return (
        <div className="menu">
            <h1>{name}</h1>
            <p>
                {cuisins.join(", ")} - {costForTwoMessage}
            </p>
            <h2>Menu</h2>
                <ul>
                    <li>Biryani</li>
                    <li>Burgers</li>
                    <li>Diet Coke</li>
                </ul>

        </div>
    );
};

export default RestaurantMenu;