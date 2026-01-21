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
