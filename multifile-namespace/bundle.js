var Validation;
(function (Validation) {
    ;
})(Validation || (Validation = {}));
//multi file namespace ->   spliting one namespace in multiple file and later merging them into single file at compile time.
///<reference path="./multi-file.ts"/>
var Validation;
(function (Validation) {
    var lettervalidator = /** @class */ (function () {
        function lettervalidator() {
        }
        lettervalidator.prototype.isValid = function (value) {
            return /^[a-zA-Z]+$/.test(value);
        };
        return lettervalidator;
    }());
    Validation.lettervalidator = lettervalidator;
})(Validation || (Validation = {}));
/// <reference path="./multi-file.ts" />
var Validation;
(function (Validation) {
    var pincodevalidator = /** @class */ (function () {
        function pincodevalidator() {
        }
        pincodevalidator.prototype.isValid = function (value) {
            return /^[0-9]{6}$/.test(value);
        };
        return pincodevalidator;
    }());
    Validation.pincodevalidator = pincodevalidator;
})(Validation || (Validation = {}));
/// <reference path="./multi-file.ts" />
/// <reference path="./letter-validator.ts" />
/// <reference path="./pincode-validator.ts" />
var l = new Validation.lettervalidator();
var p = new Validation.pincodevalidator();
console.log("Validation status = ", l.isValid("Divika"));
console.log("Validation status = ", l.isValid("Divika15"));
console.log("Validation status = ", p.isValid("425001"));
console.log("Validation status = ", p.isValid("45gh67"));
