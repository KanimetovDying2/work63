import { useEffect, useState } from "react";
import type { Post } from "../types";
import axiosApi from "../api/axiosApi";
import { Link } from "react-router-dom";
import Spinner from "../components/Spinner";

const Home = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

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
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchData();
  }, []);

  if (loading) {
    return <Spinner />;
  }

  return (
    <div className="posts-container">
      <h1>Home page</h1>
      {posts.length === 0 ? (
        <p>Add posts to start seeing them!</p>
      ) : (
        posts.map((post) => (
          <div key={post.id} className="post-card">
            <h4>{post.title}</h4>
            <small>{post.date}</small>
            <br />
            <Link to={`/posts/${post.id}`}>Read More</Link>
          </div>
        ))
      )}
    </div>
  );
};

export default Home;
