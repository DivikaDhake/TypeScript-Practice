// // promise<string> -  promise, i will give string later after some time.

// async function orderfood(): Promise<string>{ // async keyword - function will run asyncronously
//     console.log("Food ordered");

//     await new Promise(resolve => setTimeout(resolve, 5000));    

//     return "Food delivered";
// }

// async function eatfood(){
//     let f = await orderfood();    //await pause eatfood() till orderfood() executed
//                                   // await - wait till promise finishes
//     console.log(f);
//     console.log("Now you can eat food");
// }
// eatfood();

// // Promise.all - used wherever tasks are independent can run together

// async function makeburger(): Promise<string>{
//     console.log("You ordered burger");

//     await new Promise(resolve => setTimeout(resolve,5000));

//     return "Burger delivered";
// }
// async function makefries(): Promise<string>{
//     console.log("You ordered fries");

//     await new Promise(resolve => setTimeout(resolve,3000));

//     return "Fries delivered";
// }
// async function makecold(): Promise<string>{
//     console.log("You ordered coldrink");

//     await new Promise(resolve => setTimeout(resolve,2000));

//     return "cold drink delivered";
// }
// async function execute(){

//     let e = await Promise.all([
//         makeburger(),
//         makefries(),
//         makecold()
//     ]);

//     console.log(e);

// }
// execute();

// //typing callback - tells typescript that what kind of parameter to be passed to the function
// function getdata(callback: (msg:string) =>void){
//     console.log("Gettting Data");

//     setTimeout(() => {
//         callback("Got data");
//     }, 3000);
// }
// getdata((msg)=>{
//     console.log(msg);
// })



// // all four promise combinations

// async function loaduserprofile(): Promise<string>{
//     await new Promise(resolve => setTimeout(resolve, 10000));
//     return "User profile loaded";
// }
// async function loadmarks(): Promise<string>{
//     await new Promise(resolve => setTimeout(resolve, 8000));
//     return "Marks loaded";
// }
// async function loadnotification(): Promise<string>{
//     await new Promise(resolve => setTimeout(resolve, 5000));
//     return "Notification loaded";
// }
// async function demo(){
//     try{
//         let a = await Promise.all([   //Promise.all -  waits for all promise to succeed
//         loaduserprofile(),
//         loadmarks(),
//         loadnotification()
//     ]);
//         console.log("Promise.all", a);

//     }catch(err){
//         console.log("Error",err);
//     }
//     try{
//         let b = await Promise.race([  //Promise.race - returns first settled promise( resolve or reject)
//         loaduserprofile(),
//         loadmarks(),
//         loadnotification()
//     ]);
//         console.log("Promise.race", b);
//     }catch(err){
//         console.log("Error",err);
//     }
//     try{
//         let c = await Promise.allSettled([  // Promise.allSettled - wait for all to promise (no matter if any fails)
//         loaduserprofile(),
//         loadmarks(),
//         loadnotification()
//     ]);
//         console.log("Promise.allSettled", c);
//     }catch(err){
//         console.log("Error",err);
//     }
//     try{
//         let d = await Promise.any([  // Promise.any - return first fullfilled promise
//         loaduserprofile(),
//         loadmarks(),
//         loadnotification()
//     ]);
//         console.log("Promise.any", d);
//     }catch(err){
//         console.log("Error",err);
//     }

//     console.log("Program Ended")
    
// }
// demo();

// custom error classes  
class AppError extends Error{   //Javascript inbuilt error class
    constructor(message:string, code:string){
        super(message);
        this.name = this.constructor.name;
        Object.setPrototypeOf(this, new.target.prototype);
    }
}
class NetworkError extends AppError{
    constructor(){
        super("Check Your Internet Connection","NETWORK");
    }
}
class NotFoundError extends AppError{
    constructor(){
        super("Student Details not found","NOT_FOUND");
    }
}
class ValidationError extends AppError{
    constructor(){
        super("Validation error occurred","VALIDATION");
    }
}
async function loadstudent(id:number): Promise<{id:number; name:string}> {
    await new Promise(resolve => setTimeout(resolve,3000));

    if(id==0){
        throw new NetworkError;
    }
    if(id==99){
        throw new NotFoundError;
    }
    let student = id === 1 ?{id, name:"Divika"}:{id, name:""} // name is blank initially - if no student details then validation error occurs
    if(!student.name){
        throw new ValidationError;
    }
    return student;
}

async function showstudents(id:number) {
    try{
        let stud = await loadstudent(id);
        console.log("Student Details Loaded",stud);
    }
    catch(error){
        if(error instanceof NetworkError){
            console.log("Low internet connection",error);
        }
        else if(error instanceof NotFoundError){
            console.log("Student details not found",error);
        }
        else if(error instanceof ValidationError){
            console.log("Validarion error in Student details ",error);
        }
        else{
            console.log("Unexpected error occurred");
        }
    }
}
showstudents(0);


// //async iterattion - eg . fetch multiple data that arrives slowly
// // student arrives one by one slowly in a loop but taking their own time

// async function* genertor(){              // this is async generator function which will give data one by one slowly 
    
//     yield "A";               // yeild - sends one value to the loop
//     await wait(3000);

//     yield "B";              
//     await wait(3000);

//     yield "C";              
//     await wait(3000);

//     yield "D";              
//     await wait(3000);
// }

// async function wait(t:number) {       // function to create delay
    
//     await new Promise(resolve => setTimeout(resolve,t));

// }
// async function load() {   // function will handle the process

//     console.log("Student will be loading");
    
//     for await(let stud of genertor()){           //for await...of - used to consume upcoming values slowly
//         console.log("student = ",stud);
//     }
//     console.log("All four students are arrived");
// }
// load();

// //three states of Promise
// //resolve - work is fulfilled
// //pending - work is still going on
// //reject - work is rejected

// function checkresult() : Promise<string>{
//     return new Promise((resolve,reject) => {
//         console.log("Check your result");
//         setTimeout(()=>{
//             let p = false;
//             if(p){
//                 resolve("results are published");
//             }
//             else{
//                 reject("result not published");
//             }
//         },4000);
//     }); 
// }
// checkresult()
//     .then((msg)=>{
//         console.log(msg);
//     })
//     .catch((err)=>{
//         console.log(err);
//     });