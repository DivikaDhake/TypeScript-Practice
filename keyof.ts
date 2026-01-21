//keyof with explicit ype
//first use alias 
type student = {
    name:string,
    age: number,
    dept: string;
}
let s1 : keyof student;

let s:student={
    name:"DIvika",
    age:19,
    dept:"AIML"
}
function demo(obj: student, keyvalue: keyof student){
    console.log(keyvalue," : ", obj[keyvalue]);
}
demo(s, "name");
demo(s, "age");
demo(s, "dept");

// keyof with index signatures
// create type a with index signature
type a = {
    [index:string] : string
}

// function 
function demo1(key:keyof a, value:string){
    return  { [key]:value };
}

console.log("name","Divika");
console.log("dept","AIML");