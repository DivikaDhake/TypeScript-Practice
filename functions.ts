//void return type
function greet(): void{
    console.log("Hello! Good morning");
}

//return type 
function add(a:number, b:string): string{
    return a+b;
}

greet();
console.log(add(1," Divika"))

//parameters
function mul(a:number, b:number): number {
    return a*b;
}
console.log(mul(12,20));

//optional parameters
function sum1(a:number, b:number, c?:number) : number{
    return a + b + (c || 0);
}
function sum2(a:number, b:number, c?:number) : number{
    return a * b * (c || 1);
}
console.log(sum1(23,56,67));
console.log(sum1(23,77));
console.log(sum2(16,9));
console.log(sum2(16,9,2));

//default prameters
function para(a:number, b:number = 24): number{
    return a+b;
}
console.log(para(20,78));

//named parameters
function demo({dividend,divisor}: {dividend:number, divisor:number}): number{
    return dividend/divisor;
}
console.log("division = ", demo({dividend: 5030 ,divisor: 10}));

//rest parameters 
function multipleparameters(...a:number[]):void{ 
    let s = 0;
    for(let i of a){  //take each value from a and store it in i
        s = s + i;
    }
    console.log("sum of all values in parameter = ", s);
}
multipleparameters(23,54,67,12,1,34);
multipleparameters(45,77);

//type alias
type student = {
    name: string,
    roll: number,
    dept: string,
    pass: boolean
};

function demo3(stu:student){
    console.log(stu.name);
    for(let i of Object.values(stu)){  //iterates through each value in object
        console.log(i)
    }
}
let s1:student = {
    name: "Divika",
    roll: 3001,
    dept: "AIML",
    pass: true
};
demo3(s1);