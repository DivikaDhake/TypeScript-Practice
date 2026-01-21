// advanced types are special types that allows typescript to understand complex data
// basic mapped type
type user = {
    name : string;
    age: number;
    city: string;
};
type student = {
    [k in keyof user]: boolean;
};

let f:student = {
    name:true,
    age: false,
    city: true
};

console.log(f.name);
console.log(f.age);
console.log(f.city);

// mapped type modifiers
// make all properties optional or readonly or remove -? and -readonly
// optional -> ?
// 'readonly' keyword

type stud = {
    name:string,
    age: number,
    roll:number
};
type opt_stud = {
    [k in keyof stud]?: stud[k];     // key in stud set as optional and type set as type of key i.e sstud[k]
}
let s:opt_stud ={
    name:"Divika",
   // age:19, no error cause it is optional
    roll:3001
}
console.log(s.name);        // Divika
 // console.log(s.age);
console.log(s.roll);        // 3001

    // readonly

type u1 = {
    id:number,
    location: string,
}

type u2 = {
    readonly[k in keyof u1] : u1[k]; // key in u1 set as readonly and type set as type of key i.e u1[k]
};

let a:u2 = {
    id:3456,
    location:"Delhi"
};
console.log(a.id); // 3456
 // a.id = 4567; cause all keys set to be readonly
console.log(a.location); //Delhi

// key mapping - can rename or remove the keys 
// syntax - [k in keyof as `text${capitalize<k & string>}`]: type_name[k];

type emp = {
    empid:number,
    task:string,
    dept:string
};

type renamed_emp = {
    [k in keyof emp as `pre${Capitalize<k & string>}`]: emp[k];
};

function demo(obj:emp): void{
    for(let k in obj){
        let txt = "pre"+k.charAt(0).toUpperCase()+k.slice();
        console.log(txt);
    }
}
let e:emp = {
    empid:1,
    task:"create we app",
    dept:"web development"
}
console.log(demo(e))

//conditional type
//same as tertiary operator checks the type

type IsString<T> = T extends string ? "Yes it is string" : "No its not a string";
type A = IsString<string>;
type B = IsString<number>;
type C = IsString<string>;
