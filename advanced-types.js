var f = {
    name: true,
    age: false,
    city: true
};
console.log(f.name);
console.log(f.age);
console.log(f.city);
var s = {
    name: "Divika",
    // age:19, no error cause it is optional
    roll: 3001
};
console.log(s.name); // Divika
// console.log(s.age);
console.log(s.roll); // 3001
var a = {
    id: 3456,
    location: "Delhi"
};
console.log(a.id); // 3456
// a.id = 4567; cause all keys set to be readonly
console.log(a.location); //Delhi
function demo(obj) {
    for (var k in obj) {
        var txt = "pre" + k.charAt(0).toUpperCase() + k.slice();
        console.log(txt);
    }
}
var e = {
    empid: 1,
    task: "create we app",
    dept: "web development"
};
console.log(demo(e));
