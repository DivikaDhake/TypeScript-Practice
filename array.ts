//array
let a: [string, number, boolean] = ["Divika", 34, true];
a.push(90);
console.log(a);

let b: readonly [string, number, boolean] = ['Hii', 54, false];
console.log(b);

type c = [number, string];

let d: c = [99, 'Hello'];

console.log(d);

let graph: [x: number, y:number] = [23.4, 67.9];
console.log(graph);