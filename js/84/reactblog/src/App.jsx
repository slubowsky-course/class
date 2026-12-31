import { useState } from "react";
import BlogList from "./BlogList";
import Header from "./Header";
import Blog from "./Blog";

export default function App() {
  const [selectedBlog, setSelectedBlog] = useState();

  return (
    <>
      <Header onSelectBlog={setSelectedBlog} />
      {!selectedBlog && <BlogList onSelectBlog={setSelectedBlog} />}
      {selectedBlog && <Blog blog={selectedBlog} />}
    </>
  )
}
