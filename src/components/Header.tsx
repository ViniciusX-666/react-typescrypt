import exp from "constants";
import React from "react";

import styles from './Header.module.css'; // Assuming you have a CSS module for styles
const Header = () => {
    return (
        <div>
            <header className={styles.header}>
                <h1>React + TS</h1>
            </header>
        </div>
    )
}

export default Header;