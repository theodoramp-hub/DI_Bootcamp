"use strict";
// //#Exercise 1: Intersection Types
// function combine<U, V>(obj1: U, obj2: V) {
//     return {
//         ...obj1,
//         ...obj2,
//     };
// }
// let Person = {name: "Theodora", age: 46};
// let Address = {street: "Bellapais", city: "Nicosia"};
// let combined = combine(Person, Address);
// console.log(combined);
// //Exercise 2: Type Guards with Union Types
// function describeValue(value: number | string):string {
//     if (typeof value === "number") {
//         return "This is a number"
//     } if (typeof value === "string") {
//         return "This is a string"
//     }
//     return "Unsupported type";
// }
// console.log(describeValue(46)); // Output: "This is a number"
// console.log(describeValue("Theodora")); // Output: "This is a string"
// //Exercise 3: Type Guards with Union Types
// let someValue: any = "42";
// let someValueString = (<string>someValue)
// console.log(someValueString); 
// //Exercise 4: Type Guards with Union Types
// function getFirstElement(arr: number[] | string[]): number | string {
//     return arr[0];
// }
// let FirstElementNumber = <string>getFirstElement([1, 2, 3]);
// console.log(FirstElementNumber); 
// let FirstElementString = <string>getFirstElement(["Theodora", "Maria", "Petrou"]);
// console.log(FirstElementString); 
// // let FirstElementBoolean = <string>getFirstElement([true, false]);
// // console.log(FirstElementBoolean); 
// //Exercise 5: Generic Constraints
// function loglength<T extends { length: number }>(items: T): number {
//     return items.length;
// }
// let numbers = [2, 5, 10, 20, 30];
// console.log(loglength(numbers)); 
// //Exercise 6: Intersection Types and Type Guards
// type Person = {
//     name: string;
//     age: number;
// }
// type Job = {
//     position: string;
//     department: string;
// }
// type Employee = Person & Job;
// function describeEmployee(employee: Employee): string {
//     if (employee.position === "Manager") {
//         return `${employee.name} is a Manager in the ${employee.department} department.`;
//     } else if (employee.position === "Developer") {
//         return `${employee.name} is a Developer in the ${employee.department} department.`;
//     } else {
//         return `${employee.name} is an Employee in the ${employee.department} department.`;
//     }
// }
// let employee: Employee = {
//     name: "Maria",
//     age: 40,
//     position: "Developer",
//     department: "Logistics",
// };
// console.log(describeEmployee(employee)); 
//Exercise 7: Type Assertions and Generic Constraints
function formatInput(input) {
    const text = input.toString();
    return text;
}
console.log(formatInput(46));
