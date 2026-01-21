"use strict";
//namespace - a block that holds function, classes, variable all together to avoid name collisions
Object.defineProperty(exports, "__esModule", { value: true });
var School;
(function (School) {
    School.schlname = "Orion English Medium"; // export allows it to be used outside code
    function student(stud) {
        console.log("STudent name = ", stud);
    }
    School.student = student;
})(School || (School = {}));
class Faculty {
    constructor(name, subject) {
        this.name = name;
        this.subject = subject;
    }
    display() {
        console.log(this.name, " teaches ", this.subject);
    }
}
//namespace 
console.log(School.schlname); // possible to access using export keyword
School.student("Divika Dhake");
let f = new Faculty("Harry", "Science");
f.display();
// nested namespaces & namespace aliases
// namespaces within namespace - just like files within folder
var student;
(function (student) {
    student.name = "Ram";
    let sport;
    (function (sport) {
        function sport_played(sp) {
            console.log(student.name, " plays ", sp);
        }
        sport.sport_played = sport_played;
    })(sport = student.sport || (student.sport = {}));
    let subject;
    (function (subject) {
        function fav_sub(sub) {
            console.log(student.name, " likes ", sub, " subject");
        }
        subject.fav_sub = fav_sub;
    })(subject = student.subject || (student.subject = {}));
})(student || (student = {}));
console.log("student name is ", student.name);
student.sport.sport_played("Hockey");
student.subject.fav_sub("Maths");
// can create aliases of namespace using import keyword
var ssp = student.sport;
var ssub = student.subject;
ssp.sport_played("Cricket");
ssub.fav_sub("Geography");
//# sourceMappingURL=namespace.js.map