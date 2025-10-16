import { useEffect, useState } from "react";
import { MENU_URL } from "./constants.jsx";  



const useRestaurantMenu = (resId) => {
    const [resInfo, setresInfo] = useState(null);
    // fetch the data
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const data = await fetch(MENU_URL + resId);
        // const data = await fetch("https://cors-handlers.vercel.app/api/?url=https%3A%2F%2Fwww.swiggy.com%2Fdapi%2Fmenu%2Fpl%3Fpage-type%3DREGULAR_MENU%26complete-menu%3Dtrue%26lat%3D12.9351929%26lng%3D77.62448069999999%26restaurantId%3D");
        const json = await data.json();
        setresInfo(json.data);
    };
    return resInfo;

}; // "https://cors-handlers.vercel.app/api/?url=https%3A%2F%2Fwww.swiggy.com%2Fdapi%2Fmenu%2Fpl%3Fpage-type%3DREGULAR_MENU%26complete-menu%3Dtrue%26lat%3D18.9581934%26lng%3D72.8320729%26restaurantId%3D24324%26catalog_qa%3Dundefined%26submitAction%3DENTER"

export default useRestaurantMenu;
