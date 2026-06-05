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
    <div className="card shadow-sm p-4 bg-light">
      <h1 className="text-dark border-bottom pb-2">{data.title}</h1>
      <p className="lead mt-3 text-muted" style={{ whiteSpace: "pre-wrap" }}>
        {data.content}
      </p>
    </div>
  );
};

export default Contacts;
