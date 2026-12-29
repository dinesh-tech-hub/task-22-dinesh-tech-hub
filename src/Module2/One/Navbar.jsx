import React, { useContext } from 'react';
import dataContext from './ThemeContext';

function Nav() {

    const { themedata, setThemedata } = useContext(dataContext);

    return (
        <div style={{
            backgroundColor: themedata === "dark" ? "black" : "white",
            color: themedata === "dark" ? "white" : "black",
            padding: "50px"
        }}>
            <h2>My Site- Header</h2>

            <button onClick={() => setThemedata("dark")}>
                Dark Mode
            </button>

            <button onClick={() => setThemedata("light")}>
                Light Mode
            </button>
        </div>
    );
}

export default Nav;