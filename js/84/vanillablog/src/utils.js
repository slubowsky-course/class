import DOMPurify from "dompurify";
import setPage from "./page";

export function createElement(content) {
  const template = document.createElement("template");
  template.innerHTML = DOMPurify.sanitize(content);
  return template.content.firstElementChild;
}

let abortController;
export default async function load(title, url, mapper) {
  let content;
  try {
    setPage(title, "Loading...");

    abortController?.abort();
    abortController = new AbortController();

    const response = await fetch(url, { signal: abortController.signal });
    if (!response.ok) {
      throw new Error(`${response.status} - ${response.statusText}`);
    }
    let contentJson = await response.json();
    content = contentJson.map((c) => mapper(c));
  } catch (e) {
    if (e.name === "AbortError") {
      return;
    }
    console.error(e);
    content = [createElement(`<div class="error">OOPS - ${e.message}</div>`)];
  }

  return content;
}
