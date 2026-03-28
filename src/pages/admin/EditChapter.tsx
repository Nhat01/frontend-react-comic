import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../../api/client";

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors
} from "@dnd-kit/core";

import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";
import type { DragEndEvent } from "@dnd-kit/core";

// ============================
// TYPE
// ============================
type PageItem = {
  id: string;
  type: "old" | "new";
  url?: string;
  file?: File;
};

// ============================
// SORTABLE ITEM
// ============================
function SortableItem({
  item,
  index,
  onDelete
}: {
  item: PageItem;
  index: number;
  onDelete: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  };

  const src =
    item.type === "old"
      ? item.url
      : URL.createObjectURL(item.file!);

  return (
    <div ref={setNodeRef} style={style} className="bg-gray-800 p-2 rounded">

      <img src={src} className="w-full h-32 object-cover rounded" />

      <div className="flex justify-between mt-2 text-sm">
        <span>#{index + 1}</span>

        <div className="flex gap-2">
          <button {...attributes} {...listeners} className="bg-gray-600 px-2">
            drag
          </button>

          <button onClick={onDelete} className="bg-red-500 px-2">
            x
          </button>
        </div>
      </div>

    </div>
  );
}

// ============================
// MAIN
// ============================
export default function EditChapter() {
  const { id } = useParams();

  const [pages, setPages] = useState<PageItem[]>([]);
  const sensors = useSensors(useSensor(PointerSensor));

  // load chapter
  useEffect(() => {
    api.get(`/chapters/${id}`).then(res => {
      const data = res.data;

      const mapped = data.pages.map((url: string) => ({
        id: crypto.randomUUID(),
        type: "old",
        url
      }));

      setPages(mapped);
    });
  }, [id]);

  // drag
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const oldIndex = pages.findIndex(p => p.id === active.id);
    const newIndex = pages.findIndex(p => p.id === over.id);

    if (oldIndex === -1 || newIndex === -1) return;

    setPages(arrayMove(pages, oldIndex, newIndex));
  };

  // delete
  const handleDelete = (id: string) => {
    setPages(pages.filter(p => p.id !== id));
  };

  // add new images
  const handleAdd = (files: FileList | null) => {
    if (!files) return;

    const newItems: PageItem[] = Array.from(files).map(file => ({
      id: crypto.randomUUID(),
      type: "new",
      file
    }));

    setPages(prev => [...prev, ...newItems]);
  };

  // save
  const handleSave = async () => {
    const formData = new FormData();

    // giữ thứ tự
    pages.forEach((p) => {
      if (p.type === "old") {
        formData.append("oldPages", p.url!);
      } else {
        formData.append("newImages", p.file!);
      }
    });

    await api.put(`/chapters/${id}/full`, formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });

    alert("Saved!");
  };

  return (
    <div className="p-4 max-w-3xl mx-auto space-y-4">

      <h1 className="text-xl font-bold">Edit Chapter</h1>

      {/* add */}
      <input
        type="file"
        multiple
        accept="image/*"
        onChange={e => handleAdd(e.target.files)}
      />

      {/* drag list */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={pages.map(p => p.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="grid grid-cols-3 gap-2">
            {pages.map((item, i) => (
              <SortableItem
                key={item.id}
                item={item}
                index={i}
                onDelete={() => handleDelete(item.id)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <button
        onClick={handleSave}
        className="bg-blue-500 px-4 py-2 rounded"
      >
        Save
      </button>

    </div>
  );
}