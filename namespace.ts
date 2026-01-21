//namespace - a block that holds function, classes, variable all together to avoid name collisions

namespace School{
    export let schlname:string = "Orion English Medium";  // export allows it to be used outside code

    export function student(stud:string){
        console.log("STudent name = ",stud)
    }
}
class Faculty{
    name: any;
    subject: any;
    constructor(name:string, subject:string){
        this.name = name;
        this.subject = subject;
    }

    display() {
        console.log(this.name," teaches ", this.subject);
    }

}
//namespace 
console.log(School.schlname);   // possible to access using export keyword
School.student("Divika Dhake");

let f = new Faculty("Harry" , "Science");
f.display();

// nested namespaces & namespace aliases
// namespaces within namespace - just like files within folder

namespace student{
    export let name:string= "Ram"; 
    export namespace sport{
        export function sport_played(sp:string){
            console.log(name," plays ",sp);
        }
    }
    export namespace subject{
        export function fav_sub(sub:string){
            console.log(name," likes ",sub," subject");
        }
    }
}
console.log("student name is ", student.name);
student.sport.sport_played("Hockey");
student.subject.fav_sub("Maths");

// can create aliases of namespace using import keyword

import ssp = student.sport;
import ssub = student.subject;
ssp.sport_played("Cricket");
ssub.fav_sub("Geography");



