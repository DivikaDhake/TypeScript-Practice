
namespace Validation {
    export interface validator{
        isValid(value:string): boolean; //functions in interface do not need function keyword       
}
}
//multi file namespace ->   spliting one namespace in multiple file and later merging them into single file at compile time.
