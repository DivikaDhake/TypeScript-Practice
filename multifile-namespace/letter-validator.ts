///<reference path="multi-file.ts"/>

namespace Validation{
    export class lettervalidator implements validator{
        isValid(value:string): boolean{
            return /^[a-zA-Z]+$/.test(value);
        }
    }
}