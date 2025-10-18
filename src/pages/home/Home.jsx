import Header from "../../components/header/Header";
import styles from "./Home.module.scss";
import PostAll from "../../components/postGeral/PostAll";

const Home = ()=>{

    return(
        <main>
            <Header />
            <PostAll />
        </main>
    )
}

export default Home;