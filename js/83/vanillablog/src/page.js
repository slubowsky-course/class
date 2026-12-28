const titleElem = document.querySelector('#title');
const contentElem = document.querySelector('#content');

export default function setPage(title, content) {
  titleElem.textContent = title;

  if( typeof(content) === 'string') {
    contentElem.innerHTML = content;
  } else {
    contentElem.replaceChildren(...content);
  }
}
