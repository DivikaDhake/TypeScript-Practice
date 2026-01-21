var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
// Memebers: Types
var Person = /** @class */ (function () {
    function Person() {
        this.name = "Divika";
    }
    return Person;
}());
var p = new Person();
console.log(p.name); //Divika
// visibility mode 
// parameter properties & readonly
var Student = /** @class */ (function () {
    function Student(name) {
        this.name = name;
        this.name = name;
    }
    Student.prototype.display = function () {
        return this.name;
    };
    return Student;
}());
var s = new Student("John");
// s.name = "Divika";   ==>> error beacuse, readonly property can't change the value of a member
console.log(s.display()); //John
var stu = {
    name: "Harry",
    course: "AIML"
};
console.log(stu);
var Circle = /** @class */ (function () {
    function Circle(radius) {
        this.radius = radius;
        this.radius = radius;
    }
    Circle.prototype.display = function () {
        console.log("no sides");
    };
    return Circle;
}());
var Areas = /** @class */ (function (_super) {
    __extends(Areas, _super);
    function Areas(radius) {
        var _this = _super.call(this, radius) || this; // constructor in extended class must always define super().
        _this.radius = radius;
        return _this;
    }
    Areas.prototype.area = function () {
        console.log("Area = ", this.radius * this.radius * 3.14);
    };
    return Areas;
}(Circle));
var a = new Areas(6);
a.display();
a.area();
//OVERRIDE  
var Demo = /** @class */ (function () {
    function Demo(a, b) {
        this.a = a;
        this.b = b;
    }
    Demo.prototype.add = function () {
        return this.a + this.b;
    };
    return Demo;
}());
var ChildDemo = /** @class */ (function (_super) {
    __extends(ChildDemo, _super);
    function ChildDemo(a, b) {
        return _super.call(this, a, b) || this;
    }
    ChildDemo.prototype.add = function () {
        return this.a + this.b;
    };
    return ChildDemo;
}(Demo));
var c = new ChildDemo(54, 67);
console.log(c.add());
// abstract class
// members in abstract class also uses abstract keyword
// abstract class is a incomplete class
// abstract methods in abstract class are to be implemented by child class
// no need object of abstract class everything is implemented by child class
var A = /** @class */ (function () {
    function A() {
    }
    A.prototype.display = function () {
        console.log("I am class A");
    };
    A.prototype.formula = function () { };
    return A;
}());
var B = /** @class */ (function (_super) {
    __extends(B, _super);
    function B() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    B.prototype.formula = function () {
        console.log("I am a abstract method of class A which is defined in class B");
    };
    return B;
}(A));
var b = new B();
console.log(b.display());
console.log(b.formula());
