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
