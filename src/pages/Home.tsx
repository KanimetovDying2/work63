import { useEffect, useState } from "react";
import type { Post } from "../types";
import axiosApi from "../api/axiosApi";

const Home = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  const fetchData = async () => {
    try {
      const response = await axiosApi.get("/posts.json");
      if (!response.data) {
        setPosts([]);
        return;
      }

      const postsList = Object.keys(response.data).map((key) => {
        return {
          id: key,
          ...response.data[key],
        };
      });
      setPosts(postsList);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    void fetchData();
  }, []);
  return (
    <div className="posts-container">
      <h1>Home page</h1>
      {posts.length === 0 ? (
        <p>Add posts to start seeing them!</p>
      ) : (
        posts.map((post) => (
          <div key={post.id} className="post-card">
            {post.title}
            {post.text}
            {post.date}
          </div>
        ))
      )}
    </div>
  );
};

export default Home;
