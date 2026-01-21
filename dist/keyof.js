"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let s1;
let s = {
    name: "DIvika",
    age: 19,
    dept: "AIML"
};
function demo(obj, keyvalue) {
    console.log(keyvalue, " : ", obj[keyvalue]);
}
demo(s, "name");
demo(s, "age");
demo(s, "dept");
// function 
function demo1(key, value) {
    return { [key]: value };
}
console.log("name", "Divika");
console.log("dept", "AIML");
//# sourceMappingURL=keyof.js.map