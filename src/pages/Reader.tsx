import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../api/client";
import type { Chapter, ChapterNav } from "../types";
import ScrollTopButton from "../components/ScrollTopButton";

export default function Reader() {
  const { id } = useParams();

  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [nav, setNav] = useState<ChapterNav | null>(null);

  useEffect(() => {
    if (!id) return;

    api.get(`/chapters/${id}`).then(res => setChapter(res.data));
    api.get(`/chapters/${id}/navigation`).then(res => setNav(res.data));
  }, [id]);

  // preload
  useEffect(() => {
    if (!chapter) return;
    chapter.pages.forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }, [chapter]);

  if (!chapter) return <div className="p-4">Loading...</div>;

  return (
    <div className="bg-black min-h-screen text-white">

      {/* 🍞 Breadcrumb */}
      <div className="p-3 text-sm bg-gray-900 border-b border-gray-800">
        <Link to="/" className="text-blue-400">Home</Link>
        {" / "}
        <Link to={`/comic/${chapter.comicId}`} className="text-blue-400">
          Comic
        </Link>
        {" / "}
        <span>Chap {chapter.chapterNumber}</span>
      </div>

      {/* Header */}
      <div className="sticky top-0 bg-black text-center p-3 z-10">
        <h2>{chapter.title}</h2>
      </div>

      {/* Pages */}
      <div className="max-w-3xl mx-auto">
        {chapter.pages.map((img, i) => (
          <img
            key={i}
            src={img}
            className="w-full"
            loading="lazy"
          />
        ))}
      </div>

      {/* 🔄 Navigation */}
      <div className="flex justify-between p-4 max-w-3xl mx-auto">

        {nav?.prev ? (
          <Link
            to={`/read/${nav.prev._id}`}
            className="bg-gray-700 px-4 py-2 rounded"
          >
            ← Chap {nav.prev.chapterNumber}
          </Link>
        ) : <div />}

        {nav?.next ? (
          <Link
            to={`/read/${nav.next._id}`}
            className="bg-gray-700 px-4 py-2 rounded"
          >
            Chap {nav.next.chapterNumber} →
          </Link>
        ) : <div />}

      </div>

      {/* 🔝 Scroll to top */}
      <ScrollTopButton />

    </div>
  );
}