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
    <div>
      <h1>{post.title}</h1>
      <small>{post.date}</small>
      <p>{post.text}</p>
      <Link to={`/posts/${id}/edit`}>Click to edit post</Link>
      <button onClick={handleDelete}>Delete post</button>
    </div>
  );
};

export default PostDetail;
