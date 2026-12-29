import React, { useContext } from "react";
import dataContext from "./ThemeContext";

function Home() {

    const { themedata } = useContext(dataContext);

    return (
        <div style={{
            backgroundColor: themedata === "dark" ? "black" : "white",
            color: themedata === "dark" ? "white" : "black",
            padding: "50px"
        }}>

            <h1>Welcome to Dashboard</h1>

            <h3>Current Theme: {themedata}</h3>

        </div>
    );
}

export default Home;