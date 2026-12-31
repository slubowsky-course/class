import './BlogInfo.css';

export default function BlogInfo(props) {
  const {
    name,
    website,
    company: { name: companyName, catchPhrase }
  } = props.blog;

  return (
    <div className="blog" onClick={() => props.onSelectBlog(props.blog)}>
      <div className="title">{name}</div>
      <div className="website">{website}{/*`<img style="display:none" src="foo.png" onerror="alert('youve been hacked')" />`*/}</div>
      <div className="company">
        <div>{companyName}</div>
        <div>{catchPhrase}</div>
      </div>
    </div>
  )
}
