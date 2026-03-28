import { useEffect, useState } from "react";
import { api } from "../../api/client";
import type { Comic } from "../../types";
import { Link } from "react-router-dom";

export default function AdminComics() {
  const [comics, setComics] = useState<Comic[]>([]);

  const load = () => {
    api.get("/comics").then(res => setComics(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete comic?")) return;
    await api.delete(`/comics/${id}`);
    load();
  };

  return (
    <div className="p-4 space-y-3">
      <h2 className="text-xl font-bold">Comics</h2>

      <Link to="/admin/create-comic" className="block bg-blue-500 p-3 rounded">
        ➕ Tạo Comic
      </Link>

      <Link to="/admin/upload-chapter" className="block bg-green-500 p-3 rounded">
        📤 Upload Chapter
      </Link>

      {comics.map(c => (
        <div
          key={c._id}
          className="flex justify-between bg-gray-800 p-3 rounded"
        >
          <span>{c.title}</span>

          <div className="space-x-2">
            <Link
                to={`/admin/chapter-edit/${c._id}`}
                className="bg-yellow-500 px-2 py-1 rounded"
                >
                Edit
            </Link>

            <button
              onClick={() => handleDelete(c._id)}
              className="bg-red-500 px-2 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}