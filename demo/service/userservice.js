"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userservice = void 0;
// export = make this class available to other files
var userservice = /** @class */ (function () {
    function userservice() {
    }
    userservice.prototype.show = function () {
        console.log("this is show() into us2 class into us1 interface and us namespace into file nameed as userservice.ts");
    };
    return userservice;
}());
exports.userservice = userservice;
