var _a;
var a = "Divika";
console.log(a);
var b = 43.56;
console.log(b);
var c = true;
console.log(c);
var d = 3495038593003483048n;
console.log(d);
//symbol
var stud = Symbol("id");
var stud1 = Symbol("id");
console.log(stud);
console.log(stud === stud1); //false
var uniqueKey = Symbol('description');
var obj = (_a = {},
    _a[uniqueKey] = 'This is a unique property',
    _a.name = "DIvika",
    _a.roll = 3001,
    _a);
console.log(uniqueKey);
console.log(obj.roll);
console.log(obj[uniqueKey]);
