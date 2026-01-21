"use strict";
/// <reference path="multi-file.ts" />
Object.defineProperty(exports, "__esModule", { value: true });
var Validation;
(function (Validation) {
    class pincodevalidator {
        isValid(value) {
            return /^[0-9]{6}$/.test(value);
        }
    }
    Validation.pincodevalidator = pincodevalidator;
})(Validation || (Validation = {}));
//# sourceMappingURL=pincode-validator.js.map