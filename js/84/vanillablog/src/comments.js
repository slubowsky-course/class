import "./css/blog.css";
import setPage from "./page";
import load, { createElement } from "./utils";

function createComment(comment) {
  const {body, email} = comment;
  return `<div class="comment">
            <div class="body">${body}</div>
            <div class="email">${email}</div>
          </div>`;
}

export default async function loadComments(postId) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`);
    if (! response.ok) {
      throw new Error(`${response.status} - ${response.statusText}`);
    }
    const comments = await response.json();
    return comments.map(c => createComment(c)).join('');
  }
  catch(e) {
    return `<div class="error">failed to load comments ${e.message}</div>`
  }
}

// let posts;
/*export default async function loadBlog(blog) {
  let content;
  try {
    // if (!posts) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${blog.id}`);
    if (!response.ok) {
      throw new Error(`${response.status} - ${response.statusText}`);
    }
    const posts = await response.json();
    // }
    /*const postHtml* / content = posts.map(post => createPost(post));// .join('');
    // setPage('Someones blog', postHtml);
  } catch (e) {
    console.error(e);
    //setPage('Someones blog', [createElement(`<div class="error">OOPS - ${e.message}</div>`)]);
    content = [createElement(`<div class="error">OOPS - ${e.message}</div>`)];
  }

  setPage(`${blog.name}'s Blog`, content);
}*/
