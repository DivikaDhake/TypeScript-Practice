//void return type
function greet() {
    console.log("Hello! Good morning");
}
//return type 
function add(a, b) {
    return a + b;
}
greet();
console.log(add(1, " Divika"));
//parameters
function mul(a, b) {
    return a * b;
}
console.log(mul(12, 20));
//optional parameters
function sum1(a, b, c) {
    return a + b + (c || 0);
}
function sum2(a, b, c) {
    return a * b * (c || 1);
}
console.log(sum1(23, 56, 67));
console.log(sum1(23, 77));
console.log(sum2(16, 9));
console.log(sum2(16, 9, 2));
//default prameters
function para(a, b) {
    if (b === void 0) { b = 24; }
    return a + b;
}
console.log(para(20, 78));
//named parameters
function demo(_a) {
    var dividend = _a.dividend, divisor = _a.divisor;
    return dividend / divisor;
}
console.log("division = ", demo({ dividend: 5030, divisor: 10 }));
//rest parameters 
function multipleparameters() {
    var a = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        a[_i] = arguments[_i];
    }
    var s = 0;
    for (var _a = 0, a_1 = a; _a < a_1.length; _a++) { //take each value from a and store it in i
        var i = a_1[_a];
        s = s + i;
    }
    console.log("sum of all values in parameter = ", s);
}
multipleparameters(23, 54, 67, 12, 1, 34);
multipleparameters(45, 77);
function demo3(stu) {
    console.log(stu.name);
    for (var _i = 0, _a = Object.values(stu); _i < _a.length; _i++) { //iterates through each value in object
        var i = _a[_i];
        console.log(i);
    }
}
var s1 = {
    name: "Divika",
    roll: 3001,
    dept: "AIML",
    pass: true
};
demo3(s1);
