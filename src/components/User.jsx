import { useEffect, useState } from "react";


const User = (props) => {           // u can pass name also  // props and name are the parameters

    const [count, setCount] = useState(0);
    const [count2] = useState(1);

    // Making Api call over here by using useEffect Hook

    useEffect (() => {
        // Api Calls

    }, [count]);
    
     useEffect (() => {
        // Api Calls

    }, [count2]);

    // if i create setInterval Over here What'll happen

    useEffect(() => {
        const timer = setInterval(() => {
            console.log("NAMASTE REACT OP 01");
        }, 1000);
        console.log("useEffect 01");

        return () => {
            clearInterval(timer);
            console.log("useEffect Return 01");
        };
    }, []);

    console.log("render");

    return (
        <div className="user-card">
            <h1>Count = {count} </h1>
            <h1>Count2 = {count2} </h1>
            <h2> Name: {props.name} </h2>    
            <h3> Location: Europe </h3>
            <h4> Contact: @james07 </h4>

        </div>

    );

};

export default User;