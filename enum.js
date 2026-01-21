"use strict";
//enum
// special type of class which represents group of constants 
// two flavours numeric and string
Object.defineProperty(exports, "__esModule", { value: true });
//numeric default
var demo;
(function (demo) {
    demo[demo["North"] = 0] = "North";
    demo[demo["East"] = 1] = "East";
    demo[demo["West"] = 2] = "West";
    demo[demo["South"] = 3] = "South";
})(demo || (demo = {}));
;
console.log(demo.North); //by default ( if not initialized ) firest element assigns value =  0
console.log(demo.South); //then keep adding +1 to their next elementd in a sequence = 3 for south
//numeric initialized
var demo1;
(function (demo1) {
    demo1[demo1["North"] = 4] = "North";
    demo1[demo1["East"] = 5] = "East";
    demo1[demo1["West"] = 6] = "West";
    demo1[demo1["South"] = 7] = "South";
})(demo1 || (demo1 = {}));
;
console.log(demo1.North); //  4
console.log(demo1.South); //  7
var demo2;
(function (demo2) {
    demo2[demo2["North"] = 400] = "North";
    demo2[demo2["South"] = 202] = "South";
    demo2[demo2["East"] = 156] = "East";
    demo2[demo2["West"] = 900] = "West";
})(demo2 || (demo2 = {}));
;
console.log(demo2.North); //  400
console.log(demo2.South); //  202
// string enum
var demo3;
(function (demo3) {
    demo3["North"] = "N";
    demo3["South"] = "S";
    demo3["East"] = "E";
    demo3["West"] = "W";
})(demo3 || (demo3 = {}));
;
console.log(demo3.North); //  N
console.log(demo3.South); //  S
console.log(demo3.East); //  E
console.log(demo3.West); //  W
//# sourceMappingURL=enum.js.map