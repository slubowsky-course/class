import { useState } from 'react';
import './Post.css';
import Comment from './Comment';

export default function Post(props) {
  const { title, body, id: postId } = props.post;

  const [commentsShowing, setCommentsShowing] = useState();
  const [comments, setComments] = useState();
  const [loading, setLoading] = useState();
  const [error, setError] = useState();

  async function loadComments() {
    try {
      setLoading(true);
      setError();
      setComments();

      const response = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`);
      if (!response.ok) {
        throw new Error(`${response.status} - ${response.statusText}`);
      }
      let comments = await response.json();
      setComments(comments);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  function toggleComments() {
    const showing = commentsShowing;

    if (!showing) {
      loadComments();
    } else {
      //setComments();
    }

    setCommentsShowing(!showing);
  }

  return (
    <div className="post">
      <div className="title">{title}</div>
      <div>{body}</div>
      <div className="comments-area">
        <div className={`comments ${!commentsShowing ? 'closed' : ''}`} >
          {comments?.map(c => <Comment key={c.body} comment={c} />)}
        </div>
        <button onClick={toggleComments}>{commentsShowing ? 'hide' : 'show'} comments</button>
        {loading && <span>loading...</span>}
        {error && <h5>{error}</h5>}
      </div>
    </div>
  )
}
