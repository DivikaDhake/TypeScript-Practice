"use strict";
///<reference path="multi-file.ts"/>
Object.defineProperty(exports, "__esModule", { value: true });
var Validation;
(function (Validation) {
    class lettervalidator {
        isValid(value) {
            return /^[a-zA-Z]+$/.test(value);
        }
    }
    Validation.lettervalidator = lettervalidator;
})(Validation || (Validation = {}));
//# sourceMappingURL=letter-validator.js.map