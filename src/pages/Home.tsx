import { useEffect, useState } from "react";
import { api } from "../api/client";
import type { Comic } from "../types";
import { Link } from "react-router-dom";

export default function Home() {
  const [comics, setComics] = useState<Comic[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/comics").then(res => {
      setComics(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="p-4 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="bg-gray-800 h-60 animate-pulse rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="p-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {comics.map(c => (
        <Link key={c._id} to={`/comic/${c._id}`}>
          <div className="bg-gray-800 rounded-xl overflow-hidden group cursor-pointer">
            
            <div className="overflow-hidden">
              <img
                src={c.thumbnail || "https://via.placeholder.com/300x400"}
                className="w-full h-48 object-cover group-hover:scale-110 transition duration-300"
              />
            </div>

            <div className="p-2">
              <h3 className="text-sm font-semibold line-clamp-2">
                {c.title}
              </h3>

              <p className="text-xs text-gray-400">
                {c.chapterCount || 0} chapters
              </p>
            </div>

          </div>
        </Link>
      ))}
    </div>
  );
}