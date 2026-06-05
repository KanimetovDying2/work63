import { useState, useEffect } from "react";
import type { PostMutation } from "../types";
import axiosApi from "../api/axiosApi";
import { useNavigate, useParams } from "react-router-dom";
import Spinner from "../components/Spinner";

const PostForm = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [form, setForm] = useState<PostMutation>({
    title: "",
    text: "",
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    const singleAxiosCheck = async () => {
      if (id) {
        try {
          setLoading(true);
          const response = await axiosApi.get(`/posts/${id}.json`);
          if (response.data) {
            setForm({ title: response.data.title, text: response.data.text });
          }
        } catch (error) {
          console.error("Fail to load post data:", error);
        } finally {
          setLoading(false);
        }
      } else {
        setForm({ title: "", text: "" });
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
      setIsSubmitting(true);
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
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <Spinner />;
  }

  return (
    <div
      className="card shadow-sm p-4 max-width-form mx-auto"
      style={{ maxWidth: "600px" }}
    >
      <h1 className="mb-4 text-secondary">
        {id ? "Edit Post" : "Add new Post"}
      </h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label font-weight-bold">Title:</label>
          <input
            type="text"
            className="form-control"
            name="title"
            placeholder="Enter post title..."
            value={form.title}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label font-weight-bold">Text:</label>
          <textarea
            className="form-control"
            name="text"
            rows={5}
            placeholder="Type your content here..."
            value={form.text}
            onChange={handleChange}
            required
          />
        </div>
        <div className="d-flex gap-2">
          <button
            type="submit"
            className="btn btn-success px-4"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Saving..." : "Save Post"}
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => navigate("/")}
            disabled={isSubmitting}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostForm;
