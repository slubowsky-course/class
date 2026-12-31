// import { useEffect, useState } from "react";
import Post from "./Post";
import useFetch from "./useFetch";

export default function Blog(props) {
  const { id: postId } = props.blog;

  const { data: posts, loading, error } = useFetch(`https://jsonplaceholder.typicode.com/posts?userId=${postId}`);

  /*const [loading, setLoading] = useState(true);
  const [error, setError] = useState();
  const [posts, setPosts] = useState();

  useEffect(() => {
    let abortController = new AbortController();

    (async () => {
      try {
        setLoading(true);
        setError();
        setPosts();

        const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${postId}`, { signal: abortController.signal });
        if (!response.ok) {
          throw new Error(`${response.status} - ${response.statusText}`);
        }
        let posts = await response.json();
        setPosts(posts);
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
  }, [postId]);*/

  return (
    <>
      {loading && <h2>loading ...</h2>}
      {error && <h2 className="error">{error}</h2>}
      {posts && <>{posts.map(p => <Post key={p.id} post={p} />)}</>}
    </>
  )
}
