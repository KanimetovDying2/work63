import { useState, useEffect } from "react";
import type { PostMutation } from "../types";
import axiosApi from "../api/axiosApi";
import { useNavigate, useParams } from "react-router-dom";

const PostForm = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [form, setForm] = useState<PostMutation>({
    title: "",
    text: "",
  });

  useEffect(() => {
    const singleAxiosCheck = async () => {
      if (id) {
        const response = await axiosApi.get(`/posts/${id}.json`);
        setForm({ title: response.data.title, text: response.data.text });
      }
    };
    void singleAxiosCheck();
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (id) {
        await axiosApi.put(`/posts/${id}.json`, {
          ...form,
          date: new Date().toISOString(),
        });
      } else {
        await axiosApi.post("/posts.json", {
          ...form,
          date: new Date().toISOString(),
        });
      }
      setForm({ title: "", text: "" });
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>{id ? "Edit Post" : "Add new Post"}</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title:</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Text:</label>
          <textarea
            name="text"
            value={form.text}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">Save Post</button>
      </form>
    </div>
  );
};

export default PostForm;
