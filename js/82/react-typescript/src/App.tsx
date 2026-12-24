import './App.css'
import Header from './Header';
import type Person from './Person';
import Welcome from './Welcome';

const potus: Person = {
  first: 'Donald',
  last: 'Trump',
  age: 81,
  foo: 5
}

function App() {
  return (
    <>
     Hello World!

     <Welcome greeting="hello" person={potus} />

     <Header style={{color: 'red'}}>
      <h1>Hello</h1>
      <h2>goodbye</h2>
     </Header>
    </>
  )
}

export default App
