//advanced namespaces - extends same namespace 
var s = {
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
    var inmemory = /** @class */ (function () {
        function inmemory() {
            this.item = [];
        }
        inmemory.prototype.add = function (i) {
            return this.item.push(i);
        };
        inmemory.prototype.getAll = function () {
            return this.item;
        };
        return inmemory;
    }());
    datastore.inmemory = inmemory;
})(datastore || (datastore = {}));
;
var stud = new datastore.inmemory();
console.log(stud.add({ id: 34, name: "DIvika" }));
console.log(stud.add({ id: 3, name: "Aaatu" }));
console.log(stud.getAll());
