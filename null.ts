// optional chaining

type info = {
    name: string,
    address?: {
        city:string,
        pincode:number
    };
};
let a:info ={
    name:"Divika",
}
let b:info = {
    name:"Dhake",
    address :{
        city:"Bombay",
        pincode:425040
    }
}
console.log(a.address?.city);
// error for console.log(a.address.city);
console.log(b.address?.pincode)

// null coalescing
//create function which may receive null or undefined value
// ?? operator is used for null coalescing

function demo(value: string | null | undefined){
    console.log(value ?? "Guest");
}
demo(null);          //Guest
demo("DIvika");      //Divika
demo(undefined);     //Guest
demo("Welcome");     //Welcome

// NUll Assertion
// ! operator is used in Null Assertion
// ! - it tells TypeScript that value pf the variable is not null or undefined

let a1: string | null = "DIvika"; // this line says a1 can be null
 // error wiill occur if -> console.log(a1.length); when a1 is null
 console.log(a1!.length);   // this line ensures that a1 is not null because it has ! operator

 // Array Bound Handling
 // it ensures that we don't access an elements which does not exist
 // done manually using if else

let arr: number[] = [23,56,89,6];

function arraybound(value:number[], index:number){

    if(index>=0 && index<arr.length){
        console.log(arr[index]);
    }
    else{
        console.log("Array out of Bound");
    }
}
arraybound(arr,1);
arraybound(arr,6);
arraybound(arr,4);
