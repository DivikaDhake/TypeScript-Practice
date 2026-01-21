//tuples
let tup: [number,number,string,boolean,string] = [43,54,"abc",true,"pqr"];
tup.push("lmn");            
console.log(tup);

// this is "optional properties" that don't have to be defined in the object definition

let car: {type: string, mileage?: number}  = {    // mileage?: solves below problem
    type:"Mercedes",             //.....for mileage: number} = {type:Mercedes} error need to initialize mileage inside curly braces
};
car.mileage = 6687687; 
console.log(car);


// index signatures
let car1: {[index:string]: number} = {};

//index signatures are used for objects without a defined list of properties ("{}")

car1.jack = 78;
car1.mark = 89; // error if car1.mark = "ford"; cause index is of string and need number as its value

console.log(car1);

//  array =>    let a: string[] = ["dsd","ree","fyj"];                                        (push(), readonly)
//  tuple =>    let b: [string, number, boolean] = ["dbyugi", 56, true];                      (push(), readonly)
//  object =>   let c: {type:string, price:number} = {type: "Ford", price:5630000 };          ( eg-type:string )