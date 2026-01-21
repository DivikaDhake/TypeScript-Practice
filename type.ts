let a: string = "Divika";
console.log(a);

let b: number = 43.56;
console.log(b);

let c: boolean = true;
console.log(c);

let d: bigint = 3495038593003483048n;
console.log(d);

//symbol
let stud = Symbol("id");
let stud1: Symbol = Symbol("id");
console.log(stud);
console.log(stud===stud1); //false

const uniqueKey: symbol = Symbol('description');
const obj = {
  [uniqueKey]: 'This is a unique property',
  name : "DIvika",
  roll:3001
};
console.log(uniqueKey);
console.log(obj.roll);
console.log(obj[uniqueKey]);