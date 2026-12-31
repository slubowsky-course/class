import loadComments from "./comments";
import "./css/blog.css";
import setPage from "./page";
import load, { createElement } from "./utils";
import DOMPurify from "dompurify";

function createPost(post) {
  const {title, body, id } = post;
  let commentsShowing = false;

  const elem = createElement(`<div class="post">
            <div class="title">${title}</div>
            <div>${body}</div>
            <div class="comments-area">
              <div class="comments closed"></div>
              <button>show comments</button>
            </div>
          </div>`);

    const commentsElem = elem.querySelector('.comments');
    const button = elem.querySelector('button');
    button.addEventListener('click', async () => {
      if (!commentsShowing) {
        commentsElem.innerHTML = DOMPurify.sanitize(await loadComments(id));
        commentsElem.classList.remove('closed');
        button.textContent = 'hide comments';
      } else {
        commentsElem.classList.add('closed');
        button.textContent = 'show comments';
      }
      commentsShowing = !commentsShowing;
    });

    return elem;
}

export default async function loadBlog(blog) {
  const name = `${blog.name}'s Blog`;
  const posts = await load(
    name,
    `https://jsonplaceholder.typicode.com/posts?userId=${blog.id}`,
    createPost,
  );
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
