import { useEffect, useState } from "react";
import axiosApi from "../api/axiosApi";
import type { StaticPageData } from "../types";
import Spinner from "../components/Spinner";

const About = () => {
  const [data, setData] = useState<StaticPageData | null>(null);

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        const response = await axiosApi.get<StaticPageData>("/about.json");
        setData(response.data);
      } catch (error) {
        console.error("Fail to load About:", error);
      }
    };
    void fetchAboutData();
  }, []);

  if (!data) {
    return <Spinner />;
  }

  return (
    <div>
      <h1>{data.title}</h1>
      <p>{data.content}</p>
    </div>
  );
};

export default About;
