import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import type { Post } from "../types";
import axiosApi from "../api/axiosApi";
import Spinner from "../components/Spinner";

const PostDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOnePost = async () => {
      const response = await axiosApi.get(`/posts/${id}.json`);
      setPost(response.data);
    };
    void fetchOnePost();
  }, [id]);

  const handleDelete = async () => {
    try {
      await axiosApi.delete(`/posts/${id}.json`);
      navigate(`/`);
    } catch {}
  };

  if (!post) {
    return <Spinner />;
  }

  return (
    <div className="card shadow-sm p-4">
      <div className="card-body">
        <h1 className="card-title border-bottom pb-2">{post.title}</h1>
        <div className="text-muted small mb-3">
          Published: {new Date(post.date).toLocaleString()}
        </div>
        <p
          className="card-text fs-5 style-text text-secondary"
          style={{ whiteSpace: "pre-wrap" }}
        >
          {post.text}
        </p>
        <div className="mt-4 border-top pt-3 d-flex gap-2">
          <Link to={`/posts/${id}/edit`} className="btn btn-warning text-white">
            Click to edit post
          </Link>
          <button onClick={handleDelete} className="btn btn-danger">
            Delete post
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
