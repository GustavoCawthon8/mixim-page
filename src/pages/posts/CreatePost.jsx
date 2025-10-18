import Header from "../../components/header/Header";
import api from "../../api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Post.module.scss";

const CreatePost = ()=>{
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const navigate = useNavigate();

    const hanldeSubmit = async(e)=>{
        e.preventDefault();
        try{
            await api.post("/posts/create", {
                title,
                content
            });
            navigate("/");
        }catch(error){
            console.log(error);
        }
    }

    return(
        <section>
            <Header />

            <div className={styles.containerForm}>
                <form onSubmit={hanldeSubmit}>
                    <div className={styles.formControl}>
                        <label htmlFor="title">Title</label>
                        <input type="text" id="title" value={title} onChange={(e)=>setTitle(e.target.value)}/>
                    </div>
                   
                    <div className={styles.formControl} >
                        <label htmlFor="content">Content</label>
                        <textarea id="content" value={content} onChange={(e)=>setContent(e.target.value)}/>
                    </div>
                    <button type="submit">Create</button>
                </form>
            </div>
        </section>
    )
}

export default CreatePost;