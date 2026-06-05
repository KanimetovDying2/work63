import { useEffect, useState } from "react";
import axiosApi from "../api/axiosApi";
import type { StaticPageData } from "../types";
import Spinner from "../components/Spinner";

const Contacts = () => {
  const [data, setData] = useState<StaticPageData | null>(null);

  useEffect(() => {
    const fetchContactsData = async () => {
      try {
        const response = await axiosApi.get<StaticPageData>("/contacts.json");
        setData(response.data);
      } catch (error) {
        console.error("Fail to load Contacts:", error);
      }
    };
    void fetchContactsData();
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

export default Contacts;
