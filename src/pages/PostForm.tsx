import { useState } from "react";
import type { PostMutation } from "../types";
import axiosApi from "../api/axiosApi";
import { useNavigate } from "react-router-dom";

const PostForm = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<PostMutation>({
    title: "",
    text: "",
  });
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axiosApi.post("/posts.json", {
        ...form,
        date: new Date().toISOString(),
      });
      setForm({ title: "", text: "" });
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>Add new Post</h1>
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
