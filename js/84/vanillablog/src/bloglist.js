import loadPosts from "./blog";
import "./css/bloglist.css";
import setPage from "./page";
import load, { createElement } from "./utils";

function createBlog(blog) {
  const {
    name,
    website,
    company: { name: companyName, catchPhrase },
  } = blog;

  const b = createElement(`<div class="blog">
            <div class="title">${name}<img style="display:none" src="foo.png" onerror="alert('youve been hacked')"/></div>
            <div class="website">${website}</div>
            <div class="company">
              <div>${companyName}</div>
              <div>${catchPhrase}</div>
            </div>
          </div>`);

  b.addEventListener("click", () => {
    loadPosts(blog);
  });

  return b;
}

export default async function loadBlogs() {
  const blogs = await load(
    "Blogs",
    "https://jsonplaceholder.typicode.com/users",
    createBlog,
  );
  if (blogs) {
    setPage("Blogs", blogs);
  }
}

// let blogs
/*export default async function loadBlogs() {
  let content;
  try {
    // if (!blogs) {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) {
      throw new Error(`${response.status} - ${response.statusText}`);
    }
    const blogs = await response.json();
    // }
    /*const blogHtml* / content = blogs.map(blog => createBlog(blog));// .join('');
    // setPage('Blogs', blogHtml);
  } catch (e) {
    console.error(e);
    //setPage('Blogs', [createElement(`<div class="error">OOPS - ${e.message}</div>`)]);
    content = [createElement(`<div class="error">OOPS - ${e.message}</div>`)];
  }

  setPage('Blogs', content);
}*/
