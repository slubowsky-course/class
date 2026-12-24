console.log('Hello world');

function greeter(name: president/*string | number*/) {
  if (typeof name === 'string') {
    console.log(`Hello ${name.toUpperCase()}`);
  } else {
    console.log(`Hello ${name}`);
  }
}

greeter(5);
//greeter('Donald');
greeter('Donald Trump');

//let msg = 'Hi';
//msg();

let y = 5;
let z = 'hi';
//y = z;

let x: number;

x = 5;
//x = 'Hi';

type president = 'Donald Trump' | 'Joe Biden' | 'Ronald Reagen' | 5;


function foo(x: string | undefined) {
  console.log(x ?? 'nothing');
  // x.toUpperCase();
}

foo("foo");
foo(undefined);

let q;
foo(q);

const potus = {
  first: 'Donald',
  age: 80
}

const flotus: Person = {
  first: 'Melania',
  age: 55,
  spouse: potus
};

// potus.last = 'Trump';

// type Person = {first: string, age: number};
interface Person { first: string, age: number, spouse?: Person /*, weight: number*/};

function printPerson(p: Person) {
  console.log(p.first, p.age, p.spouse?.first);
}

printPerson(potus);
printPerson(flotus);


/*interface Printable {
  print: () => void
}

interface Drawable extends Printable {
  draw: () => void
}*/

type Printable = { print: () => void }
type Drawable = Printable & { draw: () => void }

function printAndDraw(pd: Drawable) {
  pd.print();
  pd.draw();
}

const pd = {
  print() {
    console.log('Im printing');
  },
  draw() {
    console.log('Im drawing');
  }
}

printAndDraw(pd);


function add(a: number, b: number): string | number {
  return a < 5 ? a + b : 'foo';
}

let sum = add(1,2);
console.log(sum);
