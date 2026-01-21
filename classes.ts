// Memebers: Types
class Person{
    name: string = "Divika";
}

let p = new Person();
console.log(p.name); //Divika

// visibility mode 

// parameter properties & readonly
class Student{

    public constructor(public readonly name:string){
        this.name = name;
    }

    public display(){
        return this.name;
    }

}
let s = new Student("John");
// s.name = "Divika";   ==>> error beacuse, readonly property can't change the value of a member
console.log(s.display()); //John

//interface

interface Stud {
    name: string,
    course: string
}
let stu:Stud = {
    name: "Harry",
    course: "AIML"
}
console.log(stu);

//interface implements & CLASS EXTENDS
interface Shapes{
    radius:number;
    display(): void;
}
class Circle implements Shapes{
    
    public constructor(public radius:number)
    {
        this.radius = radius;
    } 
    display(): void{                // if no display() then error occurs
        console.log("no sides")
    }
}
class Areas extends Circle{
    public constructor(public radius:number){
        super(radius);         // constructor in extended class must always define super().
    }
    area(): void{                 //in Typescript - in classes function keyword is not needed
        console.log("Area = ",this.radius*this.radius*3.14)
    }
}
let a = new Areas(6);
a.display();
a.area();

//OVERRIDE  
class Demo{
    public a: number;
    public b: number;
    public constructor(a:number,b:number){
        this.a = a;
        this.b = b;
    }
    public add(): number{
        return this.a+this.b;
    }
}
class ChildDemo extends Demo{

    public constructor(a:number,b:number){
        super(a,b);
    }
    public override add(): number{
        return this.a + this.b;
    }
}
let c = new ChildDemo(54,67);
console.log(c.add());

// abstract class
// members in abstract class also uses abstract keyword
// abstract class is a incomplete class
// abstract methods in abstract class are to be implemented by child class
// no need object of abstract class everything is implemented by child class

abstract class A{
    display(): void{
        console.log("I am class A")
    }
    formula(): void{}

}
class B extends A{
    formula(): void {
        console.log("I am a abstract method of class A which is defined in class B");
    }
}
let b = new B();
console.log(b.display());
console.log(b.formula());
