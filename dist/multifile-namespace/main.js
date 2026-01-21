"use strict";
/// <reference path="multi-file.ts" />
/// <reference path="letter-validator.ts" />
/// <reference path="pincode-validator.ts" />
Object.defineProperty(exports, "__esModule", { value: true });
let l = new Validation.lettervalidator();
let p = new Validation.pincodevalidator();
console.log("Validation status = ", l.isValid("Divika"));
console.log("Validation status = ", l.isValid("Divika15"));
console.log("Validation status = ", p.isValid("425001"));
console.log("Validation status = ", p.isValid("45gh67"));
//# sourceMappingURL=main.js.map