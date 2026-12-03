"use strict";
//Exercise 4: Type Guards with Union Types
function getFirstElement(arr) {
    return arr[0];
}
let FirstElementNumber = getFirstElement([1, 2, 3]);
console.log(FirstElementNumber);
let FirstElementString = getFirstElement(["Theodora", "Maria", "Petrou"]);
console.log(FirstElementString);
// let FirstElementBoolean = <string>getFirstElement([true, false]);
// console.log(FirstElementBoolean); 
