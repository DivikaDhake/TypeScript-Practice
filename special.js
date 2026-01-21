//any
var a = "DIvika";
console.log(a, " ", typeof a);
a = 56;
console.log(a, " ", typeof a);
//unkown
var num = 54;
num = "ABD";
if (typeof num == 'number') {
    console.log(num);
}
//never
//let a:never = 45;
//REPRESENT A TYPE OF VALUE THAT NEVER OCCUR
//undefined &  null
var a1 = undefined;
var b = null;
console.log(typeof a1);
console.log(typeof b);
