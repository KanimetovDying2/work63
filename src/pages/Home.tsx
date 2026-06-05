import { useEffect, useState } from "react";
import type { Post } from "../types";
import axiosApi from "../api/axiosApi";

const Home = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  const fetchData = async () => {
    try {
      const response = await axiosApi.get("/posts.json");
      setPosts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    void fetchData();
  }, []);
  return (
    <div>
      <h1>Home page</h1>
    </div>
  );
};

export default Home;
