import React from "react";

class UserClass extends React.Component {

    // Constructor is for receiving props from UserClass.jsx

    constructor (props) {
        super(props);

        // console.log(props);

        // Creating State variables

        // this.state = {
        //     count: 0, 
        //     count2: 1,

        // };

        // State Variables for Api Calls

        this.state = {
            userInfo: {
                name: "Dummy",
                location: "Default",
            },

        };

        // console.log("Child Constructor");
        // console.log("Child - Constructor" + this.props.name);

    }

    // async componentDidMount() {

    //     const data = await fetch("https://api.github.com/users/h-n-tiwari");
    //     const json = await data.json();
    //     console.log(json);

    //     this.setState ({
    //         userInfo: json,
    //     });

    //     console.log("Child - ComponentDidMount" + this.props.name);

    // }

    componentDidMount() {
        this.timer = setInterval(() => {
            console.log("NAMASTE REACT OP");
        }, 1000);

        // console.log("Child - ComponentDidMount");
    }

    componentDidUpdate(prevProps, PrevState) {
        if(
            this.state.count === PrevState.count 
        ) {
            // code
        }
         
        if(
            this.state.count2 === PrevState.count2
        ) {
            // code
        }
        // console.log("Component Did Update");
    }

    componentWillUnmount() {
        clearInterval(this.timer);
        // console.log("Component Will Unmount");
    }

    render() {

        // Re-Structure
        // const { name, location } = this.props;
        // const { count, count2 } = this.state;
        
        // console.log(this.props.name + "Child Render");

        const { name, location, avatar_url } = this.state.userInfo;
        // debugger;


        return (
            <div className="user-card">
                {/* <h1>Count : {count} </h1>
                <h1>Count2 : {count2} </h1> */}
                {/* <button onClick={()=>{
                     // never update state variable directly
                     this.setState({
                        count: this.state.count + 1,
                        count2: this.state.count2 + 1,
 
                    });
                }}
                >
                    Count Increase
                </button> */}
                <img src={avatar_url} />
                <h2> Name: {name} </h2>
                <h3> Location: {location} </h3>
                <h4> Contact: @james07 </h4>

            </div>

        );
    };

};

export default UserClass;