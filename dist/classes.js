"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Memebers: Types
class Person {
    constructor() {
        this.name = "Divika";
    }
}
let p = new Person();
console.log(p.name); //Divika
// visibility mode 
// parameter properties & readonly
class Student {
    constructor(name) {
        this.name = name;
        this.name = name;
    }
    display() {
        return this.name;
    }
}
let s = new Student("John");
// s.name = "Divika";   ==>> error beacuse, readonly property can't change the value of a member
console.log(s.display()); //John
let stu = {
    name: "Harry",
    course: "AIML"
};
console.log(stu);
class Circle {
    constructor(radius) {
        this.radius = radius;
        this.radius = radius;
    }
    display() {
        console.log("no sides");
    }
}
class Areas extends Circle {
    constructor(radius) {
        super(radius); // constructor in extended class must always define super().
        this.radius = radius;
    }
    area() {
        console.log("Area = ", this.radius * this.radius * 3.14);
    }
}
let a = new Areas(6);
a.display();
a.area();
//OVERRIDE  
class Demo {
    constructor(a, b) {
        this.a = a;
        this.b = b;
    }
    add() {
        return this.a + this.b;
    }
}
class ChildDemo extends Demo {
    constructor(a, b) {
        super(a, b);
    }
    add() {
        return this.a + this.b;
    }
}
let c = new ChildDemo(54, 67);
console.log(c.add());
// abstract class
// members in abstract class also uses abstract keyword
// abstract class is a incomplete class
// abstract methods in abstract class are to be implemented by child class
// no need object of abstract class everything is implemented by child class
class A {
    display() {
        console.log("I am class A");
    }
    formula() { }
}
class B extends A {
    formula() {
        console.log("I am a abstract method of class A which is defined in class B");
    }
}
let b = new B();
console.log(b.display());
console.log(b.formula());
//# sourceMappingURL=classes.js.map