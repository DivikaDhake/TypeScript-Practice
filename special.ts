//any
let a:any = "DIvika";
console.log(a," ", typeof a)
a=56;
console.log(a," ", typeof a);

//unkown
let num:unknown = 54;
num="ABD"
if(typeof num == 'string'){
    console.log(num);
}

//never
//let a:never = 45;
//REPRESENT A TYPE OF VALUE THAT NEVER OCCUR

//undefined &  null
let a1:undefined = undefined;
let b:null =  null;

console.log(typeof a1);
console.log(typeof b);