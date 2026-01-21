// optional chaining
var _a, _b;
var a = {
    name: "Divika",
};
var b = {
    name: "Dhake",
    address: {
        city: "Bombay",
        pincode: 425040
    }
};
console.log((_a = a.address) === null || _a === void 0 ? void 0 : _a.city);
// error for console.log(a.address.city);
console.log((_b = b.address) === null || _b === void 0 ? void 0 : _b.pincode);
// null coalescing
//create function which may receive null or unddefined value
// ?? operator is used for nul coalescing
function demo(value) {
    console.log(value !== null && value !== void 0 ? value : "Guest");
}
demo(null); //Guest
demo("DIvika"); //Divika
demo(undefined); //Guest
demo("Welcome"); //Welcome
// NUll Assertion
// ! operator is used in Null Assertion
// ! - it tells TypeScript that value pf the variable is not null or undefined
var a1 = "DIvika"; // this line sqays a can be null
// error wiill occur if -> console.log(a1.length); when a1 is null
console.log(a1.length); // this line ensures that a1 is not null because it has ! operator
// Array Bound Handling
// it ensures that we don't access and elements wich does not exist
// done manually using if else
var arr = [23, 56, 89, 6];
function arraybound(value, index) {
    if (index >= 0 && index < arr.length) {
        console.log(arr[index]);
    }
    else {
        console.log("Array out of Bound");
    }
}
arraybound(arr, 1);
arraybound(arr, 6);
arraybound(arr, 4);
