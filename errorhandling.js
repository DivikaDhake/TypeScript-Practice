// //basic try and catch block
// function divide(a:number, b:number){
//     if(b===0){
//         throw new Error("DIvide by zero error");
//     }
//     return a/b;
// }
// try{
//     let c = divide(20,0)
//     console.log("Result = ",c);
// }
// catch(err){
//     if(err instanceof Error){
//         console.log("Error = ",err)
//     }
//     else{
//         console.log("Error occurred");
//     }
// }
// // custom error classes
// class AppError extends Error{
//     constructor(msg:string){
//         super(msg);
//         Object.setPrototypeOf(this, new.target.prototype); //
//     }
// }
// class LoginError extends AppError{
//     constructor(){
//         super("Incorrect Password");
//     }
// }
// class Usernotfound extends AppError{
//     constructor(){
//         super("User does not exist");
//     }
// }
// function check(un:string, pass:number){
//     if(!un){
//         throw new Usernotfound;
//     }
//     if(pass !== 1234){
//         throw new LoginError;
//     }
//     return "Login Successful";
// }
// try{
//     let res = check("",4768);
//     console.log(res);
// }catch(err){
//     if(err instanceof Usernotfound){
//         console.log("Error occurred ",err); 
//     }
//     else if(err instanceof LoginError){
//         console.log("Error occurred ",err)
//     }
//     else{
//         console.log("Unexpected error occurred");
//     }
// }
// //typeguard - 
// class AppError extends Error{
//     constructor(msg:string){
//         super(msg);
//         Object.setPrototypeOf(this, new.target.prototype); // line used to define that validation error is far subclass of Error / object
//     }
// }
// class validationError extends AppError{  // custom error class
//     constructor(){
//         super("In Validation error - name needs to be validated");
//     }
// }
// //below this is type guard function that will return true or falce , (error: unkown) - is saying that error is of unknow type ,   error is.....   -  it is type predicate that if type guard function returns true then message is of type string.
// function isErrorwithmessage(error:unknown): error is {message : string}{  
//     return (
//         typeof error === 'object' &&          // checks whether type of error is object  
//         error !== null &&                    // error is not null
//         'message' in error &&                // and message property is present in error?
//         typeof( error as Record<string, unknown>).message === 'string'
//     );
// } 
// function isvalidationerror (error:unknown ): error is validationError {  // checks  if validation error if yes then throw validation error
//     return error instanceof validationError;
// }
// function validateuser(user:any){
//     if(!user.name){
//         throw new validationError;
//     }
// }
// try{
//     validateuser({});
// }catch(err: unknown){
//     if(isvalidationerror(err)){
//         console.error(`Validation error ${err.message}`);
//     }
//     if(isErrorwithmessage(err)){
//         console.error(`An error occurred ${err.message}`);
//     }
//     else{
//         console.log("Any error occurred")
//     }
// }
//type Assertion - // error is unkown but we let the value of error 
// if it is not then program crash rumtime 
function assertIserror(error) {
    if (!(error instanceof Error)) {
        throw Error("CAUGHT - error is not type of ERROR");
    }
}
function riskychoice(choice) {
    if (choice == 1) {
        throw Error("choice 1 - Weak Internet connection");
    }
    else if (choice == 3) {
        throw Error("choice 3 - Validation Error occurred");
    }
    else {
        throw 404;
    }
}
try {
    riskychoice(4);
}
catch (err) {
    assertIserror(err);
    console.error("Error - ".concat(err.message));
}
