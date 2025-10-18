import api from "../../api";
import styles from "./PostGeral.module.scss";
import { useState, useEffect } from "react";
import { ArrowUp, ArrowDown } from "lucide-react"; // Ícones bonitos e leves

const PostAll = () => {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    try {
      const response = await api.get("/posts/get");
      setPosts(response.data.post);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <section className={styles.postContainer}>
      {posts.map((post) => (
        <div className={styles.post} key={post.id}>
          <div className={styles.voteSection}>
            <ArrowUp className={styles.arrow} />
            <span className={styles.votes}>{Math.floor(Math.random() * 100)}</span>
            <ArrowDown className={styles.arrow} />
          </div>

          <div className={styles.contentSection}>
            <div className={styles.postHeader}>
              <span className={styles.author}>u/usuario123</span>
              <span className={styles.time}>há {post.createdAt}</span>
            </div>
            <h2>{post.title}</h2>
            <p>{post.content}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default PostAll;