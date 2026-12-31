//import { useEffect, useState } from "react";
import BlogInfo from "./BlogInfo";
import useFetch from "./useFetch";

export default function BlogList(props) {
  const { onSelectBlog } = props;

  const { data: blogs, loading, error } = useFetch('https://jsonplaceholder.typicode.com/users');

  /*const [loading, setLoading] = useState(true);
  const [error, setError] = useState();
  const [blogs, setBlogs] = useState();

  useEffect(() => {
    let abortController = new AbortController();

    (async () => {
      try {
        setLoading(true);
        setError();
        setBlogs();

        const response = await fetch('https://jsonplaceholder.typicode.com/users', { signal: abortController.signal });
        if (!response.ok) {
          throw new Error(`${response.status} - ${response.statusText}`);
        }
        let blogs = await response.json();
        setBlogs(blogs);
      } catch (e) {
        if (e.name === "AbortError") {
          return;
        }
        setError(e.message);
      } finally {
        setLoading(false);
      }
    })();

    return () => {
      abortController.abort();
    }
  }, []);*/

  return (
    <>
      {loading && <h2>loading...</h2>}
      {error && <h2 className="error">{error}</h2>}
      {blogs && <div className="blog-container">{blogs.map(b => <BlogInfo key={b.id} blog={b} onSelectBlog={onSelectBlog} />)}</div>}
    </>
  )
}
