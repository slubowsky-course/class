import type Person from "./Person";

interface WelcomeProps {
  greeting: string,
  person: Person
}

export default function Welcome(props: WelcomeProps) {
  const {greeting, person: {first, last, age}} = props;
  return (
    <div>{greeting} {first} {last} {age}</div>
  )
}
