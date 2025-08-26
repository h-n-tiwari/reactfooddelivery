import { LOGO_URL } from "../utils/constants";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";     // Link components works exactly as the Anchor Tag 
import useOnlineStatus from "../utils/useOnlineStatus";



const Header = () => {
  const [btnNameReact, setBtnNameReact] = useState("Login");
  // console.log("Header render");

  // If no dependency array => useEffect is called on every render
  // If dependency array is empty = [] => useEffect is called on initial render(just once)
  // If dependency array is [btnNameReact] => called everytime btnNameReact is updated

  // useEffect(() => {
  //   console.log("useEffect called");
  // }, [btnNameReact]);

  const onlineStatus = useOnlineStatus();

  return (
    <div className="flex justify-between bg-pink-50 shadow-lg sm:bg-yellow-50 lg:bg-violet-100">
      <div className="logo-container">
        <img className="w-40" src={LOGO_URL} />
      </div>
      <div className="flex items-center">
        <ul className="flex p-4 m-4">
          <li className="px-4">
            Online Status: {onlineStatus ? "🟢" : "🔴" };
          </li>
          <li className="px-4"> 
              <Link to="/">Home</Link> 
          </li>
          <li className="px-4"> 
              <Link to="/about">About Us</Link> 
          </li>
          <li className="px-4"> 
              <Link to="/contact">Contact Us</Link>
          </li>
           <li className="px-4"> 
              <Link to="/grocery">Grocery</Link>
          </li>
          <li className="px-4"> Cart </li>
          <button
            className="login px-4"
            onClick={() => {
              btnNameReact === "Login"
                ? setBtnNameReact("Logout")
                : setBtnNameReact("Login");
            }}
          >
            {btnNameReact}
          </button>
        </ul>
      </div>
    </div>
  );
};


export default Header;