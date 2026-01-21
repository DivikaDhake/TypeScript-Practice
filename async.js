// // promise<string> -  promise, i will give string later after some time.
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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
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
var AppError = /** @class */ (function (_super) {
    __extends(AppError, _super);
    function AppError(message, code) {
        var _newTarget = this.constructor;
        var _this = _super.call(this, message) || this;
        _this.name = _this.constructor.name;
        Object.setPrototypeOf(_this, _newTarget.prototype);
        return _this;
    }
    return AppError;
}(Error));
var NetworkError = /** @class */ (function (_super) {
    __extends(NetworkError, _super);
    function NetworkError() {
        return _super.call(this, "Check Your Internet Connection", "NETWORK") || this;
    }
    return NetworkError;
}(AppError));
var NotFoundError = /** @class */ (function (_super) {
    __extends(NotFoundError, _super);
    function NotFoundError() {
        return _super.call(this, "Student Details not found", "NOT_FOUND") || this;
    }
    return NotFoundError;
}(AppError));
var ValidationError = /** @class */ (function (_super) {
    __extends(ValidationError, _super);
    function ValidationError() {
        return _super.call(this, "Validation error occurred", "VALIDATION") || this;
    }
    return ValidationError;
}(AppError));
function loadstudent(id) {
    return __awaiter(this, void 0, void 0, function () {
        var student;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, new Promise(function (resolve) { return setTimeout(resolve, 3000); })];
                case 1:
                    _a.sent();
                    if (id == 0) {
                        throw new NetworkError;
                    }
                    if (id == 99) {
                        throw new NotFoundError;
                    }
                    student = id === 1 ? { id: id, name: "Divika" } : { id: id, name: "" } // name is blank initially - if no student details then validation error occurs
                    ;
                    if (!student.name) {
                        throw new ValidationError;
                    }
                    return [2 /*return*/, student];
            }
        });
    });
}
function showstudents(id) {
    return __awaiter(this, void 0, void 0, function () {
        var stud, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, loadstudent(id)];
                case 1:
                    stud = _a.sent();
                    console.log("Student Details Loaded", stud);
                    return [3 /*break*/, 3];
                case 2:
                    error_1 = _a.sent();
                    if (error_1 instanceof NetworkError) {
                        console.log("Low internet connection", error_1);
                    }
                    else if (error_1 instanceof NotFoundError) {
                        console.log("Student details not found", error_1);
                    }
                    else if (error_1 instanceof ValidationError) {
                        console.log("Validarion error in Student details ", error_1);
                    }
                    else {
                        console.log("Unexpected error occurred");
                    }
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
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
