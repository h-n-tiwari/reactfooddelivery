import User from "./User";
import UserFunctionalComponent from "./User";
import UserClass from "./UserClass";
import { Component } from "react";         //import React from "react";

class About extends Component {             // React.Component

    constructor(props) {
        super(props);

        // console.log("Parent Constructor");
    }

    componentDidMount() {
        // console.log("Parent Component Did Mount");
    }

    render () {
        // console.log("Parent Render");
        return (
            <div>
              <h1 className="text-3xl font-bold underline">About Class Component</h1>
                <h2>This is Namaste React Web Series</h2>

                {/* <UserClass name={"James Roulph (class)"} location={"Europe (class)"} /> */}
                {/* <UserClass name={"Elon Musk (class)"} location={"US (class)"} /> */}
                <UserFunctionalComponent />
            </div>

        )
    }
}

// const About = () => {
//     return (
//         <div>
//             <h1>About</h1>
//             <h2>This is Namaste React Web Series</h2>
//             {/* <User name={"James Roulph (function)"} /> */}

//             <UserClass name={"James Roulph (class)"} location={"Europe (class)"} />
//         </div>
//     );
// };

export default About;  