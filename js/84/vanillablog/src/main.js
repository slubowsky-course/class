import "./css/style.css";
import loadBlogs from "./bloglist";
// import setPage from "./page";

document.querySelector("#home").addEventListener("click", () => {
  loadBlogs();
});

loadBlogs();

/*setTimeout(() => {
  setPage('foo', 'bar');
}, 5000);*/
