import React, { lazy, Suspense } from "react";              // lazy is a function and Suspense is a Component which comes from react library
import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header.jsx";    // If u don't put an extension it'll still works .jsx or .js
import Body from "./components/Body.jsx";
import About from "./components/About";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Contact from "./components/Contact";
import Error from "./components/Error.jsx";
import RestaurantMenu from "./components/RestaurantMenu.jsx";
// import Grocery from "./components/Grocery.jsx";      // line no. 20  // now i'm not be grocery importing like this now i'm using lazy function to import grocery in line no. 20


// Chunking
// Code Splitting
// Dynamic Bundling
// lazy Loading
// On Demand Loading
// Dynamic Import

const Grocery = lazy(() => import("./components/Grocery.jsx"));      // this import is basically a funciton and it will take a path of the func.

/**
 * Header
 * - Logo
 * - Nav Items
 * Body
 * - Search
 * - RestaurantContainer
 *   - RestroCard
 *     - Img
 *     - Name of a res.
 *     - Star Rating
 *     - Cuisine
 *     - Delivery time
 * Footer
 * - Copyright
 * - Links
 * - Address
 * - Contact
 * @returns
 */
  



// RestaurantList is JSON Data for displaying cards
// const resArr = [
//   {
//     type: "restaurant",
//     info: {
//       type: "F",
//       id: "74453",
//       name: "Domino's Pizza",
//       uuid: "87727dbd-7f2b-4857-9763-359624165845",
//       city: "21",
//       area: "Athwa",
//       totalRatingsString: "1000+ ratings",
//       cloudinaryImageId: "bz9zkh2aqywjhpankb07",
//       cuisines: ["Pizzas"],
//       tags: [],
//       costForTwo: 40000,
//       costForTwoString: "₹400 FOR TWO",
//       deliveryTime: 45,
//       minDeliveryTime: 45,
//       maxDeliveryTime: 45,
//       slaString: "45 MINS",
//       lastMileTravel: 0,
//       slugs: {
//         restaurant: "dominos-pizza-majura-nondh-test_surat",
//         city: "surat",
//       },
//       cityState: "21",
//       address:
//         "Shop 32 To 35, Sheetal Shopping Square,Near Lb Turning Point, Bhatar Road,MAJURA NONDH, Surat,GUJARAT-395001",
//       locality: "Bhatar Road",
//       parentId: 2456,
//       unserviceable: false,
//       veg: true,
//       select: false,
//       favorite: false,
//       tradeCampaignHeaders: [],
//       aggregatedDiscountInfo: {
//         header: "FREE DELIVERY",
//         shortDescriptionList: [
//           {
//             meta: "FREE DELIVERY",
//             discountType: "FREE_DELIVERY",
//             operationType: "RESTAURANT",
//           },
//         ],
//         descriptionList: [
//           {
//             meta: "FREE DELIVERY",
//             discountType: "FREE_DELIVERY",
//             operationType: "RESTAURANT",
//           },
//         ],
//         subHeader: "",
//         headerType: 0,
//         superFreedel: "",
//       },
//       aggregatedDiscountInfoV2: {
//         header: "",
//         shortDescriptionList: [
//           {
//             meta: "Free Delivery",
//             discountType: "FREE_DELIVERY",
//             operationType: "RESTAURANT",
//           },
//         ],
//         descriptionList: [
//           {
//             meta: "FREE DELIVERY",
//             discountType: "FREE_DELIVERY",
//             operationType: "RESTAURANT",
//           },
//         ],
//         subHeader: "",
//         headerType: 0,
//         superFreedel: "",
//       },
//       chain: [],
//       feeDetails: {
//         fees: [],
//         totalFees: 0,
//         message: "",
//         title: "",
//         amount: "",
//         icon: "",
//       },
//       availability: {
//         opened: true,
//         nextOpenMessage: "",
//         nextCloseMessage: "",
//       },
//       longDistanceEnabled: 0,
//       rainMode: "NONE",
//       thirdPartyAddress: false,
//       thirdPartyVendor: "",
//       adTrackingID: "",
//       badges: {
//         imageBased: [],
//         textBased: [],
//         textExtendedBadges: [],
//       },
//       lastMileTravelString: "2.1 kms",
//       hasSurge: false,
//       sla: {
//         restaurantId: "74453",
//         deliveryTime: 45,
//         minDeliveryTime: 45,
//         maxDeliveryTime: 45,
//         lastMileTravel: 0,
//         lastMileDistance: 0,
//         serviceability: "SERVICEABLE",
//         rainMode: "NONE",
//         longDistance: "NOT_LONG_DISTANCE",
//         preferentialService: false,
//         iconType: "EMPTY",
//       },
//       promoted: false,
//       avgRating: "4.0",
//       totalRatings: 1000,
//       new: false,
//     },
//     subtype: "basic",
//   },
//   {
//     type: "restaurant",
//     info: {
//       type: "F",
//       id: "410476",
//       name: "The Brooklyn Creamery - Healthy Ice Cream",
//       uuid: "82e23b48-b6bd-4ee0-9746-06737ec062b0",
//       city: "21",
//       area: "althan bhatar",
//       totalRatingsString: "100+ ratings",
//       cloudinaryImageId: "ldtibwymvzehvmdwl8la",
//       cuisines: ["Desserts", "Ice Cream", "Healthy Food"],
//       tags: [],
//       costForTwo: 20000,
//       costForTwoString: "₹200 FOR TWO",
//       deliveryTime: 31,
//       minDeliveryTime: 30,
//       maxDeliveryTime: 40,
//       slaString: "30-40 MINS",
//       lastMileTravel: 6.300000190734863,
//       slugs: {
//         restaurant: "the-brooklyn-creamery-low-cal-ice-cream-adajan-fc-adajan",
//         city: "surat",
//       },
//       cityState: "21",
//       address:
//         "C paiki, Chalta no. 23, Guru Ashish Building, Ground Floor, Opp Kotyark Nagar, Rander Road, Surat 395005",
//       locality: "Adajan FC",
//       parentId: 236673,
//       unserviceable: true,
//       veg: true,
//       select: false,
//       favorite: false,
//       tradeCampaignHeaders: [],
//       aggregatedDiscountInfo: {
//         header: "FREE DELIVERY",
//         shortDescriptionList: [
//           {
//             meta: "FREE DELIVERY",
//             discountType: "FREE_DELIVERY",
//             operationType: "RESTAURANT",
//           },
//         ],
//         descriptionList: [
//           {
//             meta: "FREE DELIVERY",
//             discountType: "FREE_DELIVERY",
//             operationType: "RESTAURANT",
//           },
//         ],
//         subHeader: "",
//         headerType: 0,
//         superFreedel: "",
//       },
//       aggregatedDiscountInfoV2: {
//         header: "",
//         shortDescriptionList: [
//           {
//             meta: "Free Delivery",
//             discountType: "FREE_DELIVERY",
//             operationType: "RESTAURANT",
//           },
//         ],
//         descriptionList: [
//           {
//             meta: "FREE DELIVERY",
//             discountType: "FREE_DELIVERY",
//             operationType: "RESTAURANT",
//           },
//         ],
//         subHeader: "",
//         headerType: 0,
//         superFreedel: "",
//       },
//       chain: [],
//       feeDetails: {
//         fees: [],
//         totalFees: 0,
//         message: "",
//         title: "",
//         amount: "",
//         icon: "",
//       },
//       availability: {
//         opened: true,
//         nextOpenMessage: "",
//         nextCloseMessage: "",
//       },
//       longDistanceEnabled: 0,
//       rainMode: "NONE",
//       thirdPartyAddress: false,
//       thirdPartyVendor: "",
//       adTrackingID: "",
//       badges: {
//         imageBased: [],
//         textBased: [],
//         textExtendedBadges: [],
//       },
//       lastMileTravelString: "6.3 kms",
//       hasSurge: false,
//       sla: {
//         restaurantId: "410476",
//         deliveryTime: 31,
//         minDeliveryTime: 30,
//         maxDeliveryTime: 40,
//         lastMileTravel: 6.300000190734863,
//         lastMileDistance: 0,
//         serviceability: "SERVICEABLE_WITH_BANNER",
//         rainMode: "NONE",
//         longDistance: "NOT_LONG_DISTANCE",
//         preferentialService: false,
//         iconType: "EMPTY",
//       },
//       promoted: false,
//       avgRating: "4.4",
//       totalRatings: 100,
//       new: false,
//     },
//     subtype: "basic",
//   },
// ];


// not using keys (not acceptable) <<<< index as key <<<<<<<<<<< unique id (best practice)

const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Outlet />
    </div>
  );
};

const appRouter = createBrowserRouter ([
  {
    path: "/",
    element: <AppLayout />, 
    children: [
      {
        path: "/",
        element: <Body />,
      },
      {
          path: "/about",
          element: <About />
      },
      {
         path: "/contact",
         element: <Contact />
      },
      {
         path: "/grocery",
         element: 
        <Suspense 
          fallback={<h1>Loading......</h1>}>  
          <Grocery/>
        </Suspense>,          // Fallback is a PlaceHolder // {} => it is a jsx and we can pass tag or shimmer inside it
      },
      {
        path: "/restaurants/:resId",
        element: <RestaurantMenu />,
      }

    ],
    errorElement: <Error />,
  },
  
]);

//Creating root
const root = ReactDOM.createRoot(document.getElementById("root"));

//Rendering App
root.render(<RouterProvider router={appRouter} />);

console.log("Hello World!");
console.log("Hello World!");
console.log("Hello World!");
console.log("Hello World!");
