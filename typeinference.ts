// explicit type

let a: string = "Hii! How are you doing ?";
console.log(a);
console.log(typeof a);

let b: number = 0x43; //hexadecimal
console.log(b);

//type inference

let d = "is this a string?";
console.log(d,"-",typeof d);

//contextual typing
let a1 = [19,56,97,89];
a1.forEach(n => {
    console.log(n.toFixed());
});

// type inference in object literals
let student = {
    name:"Divika",
    age:19,
    dept:"AIML",
    address : {
        city:"Delhi",
        pincode:"452002"
    }
}

console.log("name of students = ",student.name," type= ", typeof student.name);
console.log("age of students = ",student.age," type=  ",  typeof student.age);
console.log("dept of students = ",student.dept," type=  ",  typeof student.dept);
console.log("city of students = ",student.address.city," type=  ",  typeof student.address.city);
console.log("Pincode of students = ",student.address.pincode," type=  ",  typeof student.address.pincode);

// const assertion

let stud={
    name:"Henry",
    roll:456,
    course:"CS"
} as const;
console.log(stud.name);
// stud.name="Hii"; error

// Type Gurds -  checks - typeof, instanceof, in
// control flow analysis - include - if-else, switch automatically narrow the the type (updates the type of variable automatically)
function check(txt : (String | number)){
    if(typeof txt === "string"){
        console.log("it is string", txt.toUpperCase());
    }
    else{
        console.log("it is number - ", txt);
    }

}
check(34.56784);
check("Divika Dhake");

//control flow analysis
interface Circle{
    kind:"circle",
    radius:number,
    circumference:number
};
interface Square{
    kind:"square",
    side:number
};

function shape(s :(Circle | Square)){
    console.log("Shape is ",s.kind);

    switch(s.kind){
        case "circle":
            return 3.14 *s.radius*s.radius;
        case "square":
            return s.side*s.side;
    }
}
console.log("Area of circle = ",shape({kind:"circle", radius:4, circumference:78}));
console.log("Area of square = ",shape({kind:"square", side:16}));

