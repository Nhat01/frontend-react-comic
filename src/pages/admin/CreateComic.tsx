import { useState } from "react";
import { api } from "../../api/client";

export default function CreateComic() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async () => {
    await api.post("/comics", { title, description });
    alert("Created!");
    setTitle("");
    setDescription("");
  };

  return (
    <div className="p-4 max-w-md mx-auto space-y-3">
      <h2 className="text-lg font-bold">Tạo Comic</h2>

      <input
        placeholder="Title"
        className="w-full p-2 bg-gray-800 rounded"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description"
        className="w-full p-2 bg-gray-800 rounded"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-500 px-4 py-2 rounded"
      >
        Create
      </button>
    </div>
  );
}