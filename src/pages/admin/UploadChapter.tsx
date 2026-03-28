import { useEffect, useState } from "react";
import { api } from "../../api/client";
import type { Comic } from "../../types";

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors
} from "@dnd-kit/core";

import type { DragEndEvent } from "@dnd-kit/core";

import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";

// ============================
// Sortable Item
// ============================
function SortableItem({
  file,
  index,
  onDelete
}: {
  file: File;
  index: number;
  onDelete: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: file.name + index });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  };

  return (
    <div ref={setNodeRef} style={style} className="bg-gray-800 p-2 rounded">

      <img
        src={URL.createObjectURL(file)}
        className="w-full h-32 object-cover rounded"
      />

      <div className="flex justify-between mt-2 text-sm">
        <span>#{file.name + 1}</span>

        <div className="flex gap-2">
          <button {...attributes} {...listeners} className="bg-gray-600 px-2 rounded">
            drag
          </button>

          <button onClick={onDelete} className="bg-red-500 px-2 rounded">
            x
          </button>
        </div>
      </div>

    </div>
  );
}

// ============================
// Main Component
// ============================
export default function UploadChapter() {
  const [comics, setComics] = useState<Comic[]>([]);
  const [comicId, setComicId] = useState("");
  const [title, setTitle] = useState("");
  const [chapterNumber, setChapterNumber] = useState(1);
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);

  const sensors = useSensors(useSensor(PointerSensor));

  // load comics
  useEffect(() => {
    api.get("/comics").then(res => setComics(res.data));
  }, []);

  // drag end
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    // 🔥 fix ở đây
    if (!over || active.id === over.id) return;

    const oldIndex = files.findIndex(
        (f, i) => f.name + i === active.id
    );

    const newIndex = files.findIndex(
        (f, i) => f.name + i === over.id
    );

    setFiles(arrayMove(files, oldIndex, newIndex));
    };

  // delete file
  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  // reverse
  const reverseFiles = () => {
    setFiles([...files].reverse());
  };

  // upload
  const handleUpload = async () => {
    if (!comicId || files.length === 0) {
      alert("Thiếu dữ liệu");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("comicId", comicId);
      formData.append("title", title);
      formData.append("chapterNumber", String(chapterNumber));

      files.forEach(file => {
        formData.append("images", file);
      });

      await api.post("/chapters", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      alert("Upload thành công!");

      // reset
      setFiles([]);
      setTitle("");
      setChapterNumber(1);

    } catch (err) {
      console.error(err);
      alert("Upload lỗi");
    }

    setLoading(false);
  };

  return (
    <div className="p-4 max-w-2xl mx-auto space-y-4">

      <h1 className="text-xl font-bold">Upload Chapter</h1>

      {/* chọn comic */}
      <select
        className="w-full p-2 bg-gray-800 rounded"
        value={comicId}
        onChange={e => setComicId(e.target.value)}
      >
        <option value="">Chọn comic</option>
        {comics.map(c => (
          <option key={c._id} value={c._id}>
            {c.title}
          </option>
        ))}
      </select>

      {/* title */}
      <input
        placeholder="Chapter title"
        className="w-full p-2 bg-gray-800 rounded"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      {/* number */}
      <input
        type="number"
        className="w-full p-2 bg-gray-800 rounded"
        value={chapterNumber}
        onChange={e => setChapterNumber(Number(e.target.value))}
      />

      {/* upload */}
      <input
        type="file"
        multiple
        accept="image/*"
        onChange={e => {
          const newFiles = Array.from(e.target.files || []);
          setFiles(prev => [...prev, ...newFiles]);
        }}
      />

      {/* actions */}
      <div className="flex gap-2">
        <button
          onClick={reverseFiles}
          className="bg-yellow-500 px-3 py-1 rounded"
        >
          Reverse
        </button>

        <button
          onClick={() => setFiles([])}
          className="bg-red-500 px-3 py-1 rounded"
        >
          Clear
        </button>
      </div>

      {/* preview + drag */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={files.map((f, i) => f.name + i)}
          strategy={verticalListSortingStrategy}
        >
          <div className="grid grid-cols-3 gap-2">
            {files.map((file, i) => (
              <SortableItem
                key={file.name + i}
                file={file}
                index={i}
                onDelete={() => removeFile(i)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {/* submit */}
      <button
        onClick={handleUpload}
        disabled={loading}
        className="w-full bg-green-500 py-2 rounded"
      >
        {loading ? "Uploading..." : "Upload"}
      </button>

    </div>
  );
}