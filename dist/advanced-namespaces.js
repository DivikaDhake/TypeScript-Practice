"use strict";
//advanced namespaces - extends same namespace 
Object.defineProperty(exports, "__esModule", { value: true });
let s = {
    name: "Divika",
    age: 19,
    roll: 23467
};
console.log(s.name);
console.log(s.age);
console.log(s.roll);
//namespace generic - namespace used for any type like eg- to store student record, emp data, faulty data under single namespace
// <T> - generic which says not sure about a type
var datastore;
(function (datastore) {
    class inmemory {
        constructor() {
            this.item = [];
        }
        add(i) {
            return this.item.push(i);
        }
        getAll() {
            return this.item;
        }
    }
    datastore.inmemory = inmemory;
})(datastore || (datastore = {}));
;
let stud = new datastore.inmemory();
console.log(stud.add({ id: 34, name: "DIvika" }));
console.log(stud.add({ id: 3, name: "Aaatu" }));
console.log(stud.getAll());
//# sourceMappingURL=advanced-namespaces.js.map