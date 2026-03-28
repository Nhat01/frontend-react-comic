import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../api/client";
import type { Chapter } from "../types";

export default function ComicDetail() {
  const { id } = useParams();
  const [chapters, setChapters] = useState<Chapter[]>([]);

  useEffect(() => {
    if (!id) return;
    api.get(`/chapters/comic/${id}`).then(res => setChapters(res.data));
  }, [id]);

  return (
    <div className="p-4 max-w-2xl mx-auto">
        <h2 className="text-xl font-bold mb-4">Danh sách Chapter</h2>

        <div className="grid grid-cols-2 gap-2">
            {chapters.map(ch => (
            <Link
                key={ch._id}
                to={`/read/${ch._id}`}
                className="bg-gray-800 p-3 rounded hover:bg-gray-700 text-center"
            >
                Chap {ch.chapterNumber}
            </Link>
            ))}
        </div>
    </div>
  );
}