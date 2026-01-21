//enum

//numeric default
enum demo {
    North,
    East,
    West,
    South
};

console.log(demo.North); //  0
console.log(demo.South); //  3 for south

//numeric initialized
enum demo1 {
    North = 4,
    East,
    West,
    South
};

console.log(demo1.North); //  4
console.log(demo1.South); //  7

enum demo2{
    North = 400,
    South = 202,
    East = 156,
    West = 900
};

console.log(demo2.North); //  400
console.log(demo2.South); //  202

// string enum
enum demo3{
    North = 'N',
    South = 'S',
    East = 'E',
    West = 'W'
};

console.log(demo3.North); //  N
console.log(demo3.South); //  S
console.log(demo3.East); //  E
console.log(demo3.West); //  W