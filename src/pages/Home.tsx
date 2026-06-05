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
      <h1 className="mb-4">Home page</h1>
      {posts.length === 0 ? (
        <div className="alert alert-info">Add posts to start seeing them!</div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 g-4">
          {posts.map((post) => (
            <div key={post.id} className="col">
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <h4 className="card-title text-primary">{post.title}</h4>
                  <h6 className="card-subtitle mb-2 text-muted small">
                    {new Date(post.date).toLocaleDateString()}
                  </h6>
                  <div className="mt-auto">
                    <Link
                      to={`/posts/${post.id}`}
                      className="btn btn-outline-primary btn-sm mt-2"
                    >
                      Read More &gt;&gt;
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
