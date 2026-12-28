import './css/blog.css';
import setPage from "./page";
import load, { createElement } from './utils';

function createPost(post) {
  return createElement(`<div class="post">
            <div class="title">${post.title}</div>
            <div>${post.body}</div>
          </div>`);
}

export default async function loadBlog(blog) {
  const name = `${blog.name}'s Blog`;
  const posts = await load(name, `https://jsonplaceholder.typicode.com/posts?userId=${blog.id}`, createPost);
  if (posts) {
    setPage(name, posts);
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
