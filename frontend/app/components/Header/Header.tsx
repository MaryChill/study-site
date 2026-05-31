import React from "react";
import Nav from "@/components/Nav/Nav";
import styles from "./Header.module.css"

const Header:React.FC = () => {
    return (
        <header className={styles.header}>
            <div className="container">
                <Nav/>
            </div>

        </header>
    )
}
export default Header