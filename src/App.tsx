import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ComicDetail from "./pages/ComicDetail";
import Reader from "./pages/Reader";
import Header from "./components/Header";
import AdminHome from "./pages/admin/AdminHome";
import CreateComic from "./pages/admin/CreateComic";
import UploadChapter from "./pages/admin/UploadChapter";
import EditChapter from "./pages/admin/EditChapter";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/comic/:id" element={<ComicDetail />} />
        <Route path="/read/:id" element={<Reader />} />
        <Route path="/admin" element={<AdminHome />} />
        <Route path="/admin/create-comic" element={<CreateComic />} />
        <Route path="/admin/chapter-edit/:id" element={<EditChapter />} />
        <Route path="/admin/upload-chapter" element={<UploadChapter />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;