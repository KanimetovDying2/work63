import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import PostDetail from "./pages/PostDetail";
import PostForm from "./pages/PostForm";
import About from "./pages/About";
import Contacts from "./pages/Contacts";
import "./App.css";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="posts" element={<Home />} />
        <Route path="new-post" element={<PostForm />} />
        <Route path="posts/:id" element={<PostDetail />} />
        <Route path="posts/:id/edit" element={<PostForm />} />
        <Route path="about" element={<About />} />
        <Route path="contacts" element={<Contacts />} />
        <Route
          path="*"
          element={
            <div>
              <h1>Page not found! (404)</h1>
            </div>
          }
        />
      </Route>
    </Routes>
  );
};

export default App;
