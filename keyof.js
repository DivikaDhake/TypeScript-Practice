var s1;
var s = {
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
    var _a;
    return _a = {}, _a[key] = value, _a;
}
console.log(1, "Divika");
console.log(2, "AIML");
