import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import type { Post } from "../types";
import axiosApi from "../api/axiosApi";

const PostDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);

  useEffect(() => {
    const fetchOnePost = async () => {
      const response = await axiosApi.get(`/posts/${id}.json`);
      setPost(response.data);
    };
    void fetchOnePost();
  }, [id]);
  return (
    <div>
      {!post ? (
        <div>Loading Post...</div>
      ) : (
        <div>
          <h1>{post.title}</h1>
          <small>{post.date}</small>
          <p>{post.text}</p>
          <Link to={`/posts/${id}/edit`}>Click to edit post</Link>
        </div>
      )}
    </div>
  );
};

export default PostDetail;
