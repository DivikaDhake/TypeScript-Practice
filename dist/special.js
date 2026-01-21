"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//any
let a = "DIvika";
console.log(a, " ", typeof a);
a = 56;
console.log(a, " ", typeof a);
//unkown
let num = 54;
num = "ABD";
if (typeof num == 'string') {
    console.log(num);
}
//never
//let a:never = 45;
//REPRESENT A TYPE OF VALUE THAT NEVER OCCUR
//undefined &  null
let a1 = undefined;
let b = null;
console.log(typeof a1);
console.log(typeof b);
//# sourceMappingURL=special.js.map