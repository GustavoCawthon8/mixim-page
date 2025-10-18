import { Link } from "react-router-dom";
import styles from "./Header.module.scss";

const Header = ()=>{
    return(
        <header>
            <h1>Mixim</h1>
            <nav>
               <Link to="/">Home</Link>
               <Link to="/create/post">Create</Link>
               <Link to="/profile">Profile</Link>
            </nav>
        </header>
    )
}

export default Header;