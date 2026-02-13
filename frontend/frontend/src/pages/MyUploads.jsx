import { useEffect, useState } from "react";
import API from "../api/axios";

const MyUploads = () => {
  const [uploads, setUploads] = useState([]);

  useEffect(() => {
    const fetchUploads = async () => {
      try {
        const { data } = await API.get("/my-uploads");
        setUploads(data);
      } catch (err) {
        console.error("Failed to fetch uploads", err);
      }
    };

    fetchUploads();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-8 py-10">
      <h2 className="text-3xl font-bold mb-6">My Uploads</h2>

      {uploads.length === 0 ? (
        <p className="text-slate-500">No uploads found.</p>
      ) : (
        <div className="grid gap-4">
          {uploads.map((file, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded-xl shadow"
            >
              <h3 className="font-semibold">{file.filename}</h3>
              <p className="text-sm text-slate-500">
                Uploaded on {file.uploaded_at}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyUploads;
