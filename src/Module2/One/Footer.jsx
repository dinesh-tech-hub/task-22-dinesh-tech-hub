import React, { useContext } from "react";
import dataContext from "./ThemeContext";

function Footer() {

    const { themedata } = useContext(dataContext);

    return (
        <div style={{
            backgroundColor: themedata === "dark" ? "black" : "white",
            color: themedata === "dark" ? "white" : "black",
            padding: "50px"
        }}>

            <h1>Footer section</h1>

            <h3>Thanks</h3>

        </div>
    );
}

export default Footer;