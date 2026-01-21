//advanced namespaces - extends same namespace 

namespace studentapp{
    export interface student{
        name:string;
        age:number;
    }
}
namespace studentapp{
    export interface student{
        roll?:number;               //optional 
    }
}

let s:studentapp.student = {
    name:"Divika",
    age:19,
    roll:23467

}

console.log(s.name);
console.log(s.age);
console.log(s.roll);

//namespace generic - namespace used for any type like eg- to store student record, emp data, faulty data under single namespace
// <T> - generic which says not sure about a type

namespace datastore{
    export interface Repository<T>{
        add(item: T) : void;
        getAll(): T[];
    }

    export class inmemory<T> implements Repository<T>{
        private item : T[] = [];
        add(i:T) {
            return this.item.push(i);
        }
        getAll(): T[] {
            return this.item;
        }
    }
}

interface s{
    id:number,
    name:string
};
let stud = new datastore.inmemory<s>();
console.log(stud.add({id:34,name:"DIvika"}));
console.log(stud.add({id:3,name:"Aaatu"}));
console.log(stud.getAll());

