import './style.css';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<div>
  Hello World
</div>
`;

interface Person { first: string, age: number, spouse?: Person /*, weight: number*/};

let letters = ['a', 'b', 'c'];
let numbers = [1, 2, 3];
let mixed: (string | number | Person)[] = ['a', 2];

//letters.push(4);
mixed.push(3);
mixed.push('d');
mixed.push({first: 'Donald', age: 80});

function allBut<T>(arr: T[], index: number) { //(string | number)[], index: number) {
  return arr.filter((e: T, i: number) => i !== index); //string | number, i: number) => i !== index);
}

let newLetters = allBut(letters, 0);
console.log(newLetters);
// newLetters.push(4);

let newNumbers = allBut(numbers, 1);
console.log(newNumbers);

let position: [lat: number, lng: number];

position = [1, 2];

console.log(position, position[0], position[1]);

class Student {
  /*first: string;
  last: string;*/
  //#weight: number;

  constructor(public first: string, public last: string, private weight: number) {
    /*this.first = first;
    this.last = last;*/
    //this.#weight = 200;
  }
}

const p = new Student('Donald', 'Trump', 200);
console.log(p.first, p.last, p.weight);

abstract class Base {
  abstract foo(x: number): void;
}

class Subclass extends Base {
  foo(x: number): void {
    console.log(x);
  }
}

//let b = new Base();
//console.log(b);
let s = new Subclass();
console.log(s);
