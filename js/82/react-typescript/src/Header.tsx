import { useState, type CSSProperties, type ReactNode } from "react"

interface HeaderProps {
  children: ReactNode,
  style: CSSProperties
}

export default function Header(props: HeaderProps) {
  const [visible, setVisible] = useState(true);

  return (
    <>
      <button onClick={() => setVisible(!visible)}>{visible ? "Hide" : "Show"}</button>
      {visible && <header style={props.style}>
        {props.children}
      </header>}
    </>
  )
}
