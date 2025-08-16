import exp from "constants";
import React from "react";
import styles from './Footer.module.css'

const Footer = () => {
    return (
        <div>
          <footer className={styles.footer}>
            <span>React + TS Todo</span> @ 2025
         </footer>  
        </div>
    )
}

export default Footer;