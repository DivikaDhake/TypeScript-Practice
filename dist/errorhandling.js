"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//basic try and catch block
function divide(a, b) {
    if (b === 0) {
        throw new Error("DIvide by zero error");
    }
    return a / b;
}
try {
    let c = divide(20, 0);
    console.log("Result = ", c);
}
catch (err) {
    if (err instanceof Error) {
        console.log("Error = ", err);
    }
    else {
        console.log("Error occurred");
    }
}
// custom error classes
class AppError extends Error {
    constructor(msg) {
        super(msg);
        Object.setPrototypeOf(this, new.target.prototype); //
    }
}
class LoginError extends AppError {
    constructor() {
        super("Incorrect Password");
    }
}
class Usernotfound extends AppError {
    constructor() {
        super("User does not exist");
    }
}
function check(un, pass) {
    if (!un) {
        throw new Usernotfound;
    }
    if (pass !== 1234) {
        throw new LoginError;
    }
    return "Login Successful";
}
try {
    let res = check("Divika", 4768);
    console.log(res);
}
catch (err) {
    if (err instanceof Usernotfound) {
        console.log("Error occurred ", err);
    }
    else if (err instanceof LoginError) {
        console.log("Error occurred ", err);
    }
    else {
        console.log("Unexpected error occurred");
    }
}
//# sourceMappingURL=errorhandling.js.map