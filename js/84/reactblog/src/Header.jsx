import './Header.css';

export default function Header({ onSelectBlog }) {
  return (
    <header>
      <h1>PCS Blogs</h1>
      <h2 id="title"></h2>
      <nav>
        <ul>
          <li><a id="home" href="#" onClick={() => onSelectBlog()}>blogs</a></li>
        </ul>
      </nav>
    </header>
  )
}
