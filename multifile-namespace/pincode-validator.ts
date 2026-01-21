/// <reference path="multi-file.ts" />

namespace Validation {
  export class pincodevalidator implements validator {
    isValid(value: string): boolean {
      return /^[0-9]{6}$/.test(value);
    }
  }
}
