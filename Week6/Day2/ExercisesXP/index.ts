// //Exercise 1: Class with Access Modifiers

// class Employee {
//     private name: string;
//     private salary: number;
//     public position: string;
//     protected department: string;


//     constructor(name: string, salary: number, position: string, department: string) {
//         this.name = name;
//         this.salary = salary;
//         this.position = position;
//         this.department = department;
//     }

//     public getEmployeeInfo (): string{
//         return `${this.name} ${this.position}`;
//     }
// }

// let employee = new Employee ("Marios", 3000, "Director", "Management");
// console.log(employee.getEmployeeInfo());

// //Exercise 2: Readonly Properties in a Class

// class Product {
//     readonly id: number;
//     public name: string;
//     public price: number;

//     constructor (id: number, name: string, price: number) {
//         this.id = id;
//         this.name = name;
//         this.price = price;
//     }

//     getProductInfo() :string {
//         return `${this.id} ${this.name} ${this.price}`
//     }
// }

// let product = new Product (794360, "Babytoy", 30)
// console.log(product.getProductInfo());


// product.id = 805811
// console.log(product.getProductInfo());

// //Exercise 3: Class Inheritance

// class Animal {
//     public name: string;
//         constructor (name: string) {
//         this.name = name;
//         }
    
//     makeSound(): string {
//         return `A ${this.name}`
//     }
// }

// let animal = new Animal ("dog")
// console.log(animal.makeSound())

// class Dog extends Animal {
//     constructor (name: string){
//     super(name)
//     }   

//     override makeSound(): string {
//         return "bark"
//     }
// }

// let dog = new Dog ("dog");
// console.log(dog.makeSound())

// // Exercise 4: Static Properties and Methods
// class Calculator {
//     static add(a: number, b: number): number{
//         return a + b;
//     }
//     static subtract(a: number, b: number): number {
//         return a - b;    
//     }
// }

// console.log(Calculator.add(10,5));
// console.log(Calculator.subtract(10,5));

//Exercise 5: Extending Interfaces with Optional and Readonly Properties

interface User {
    readonly id: number;
    name: string;
    email: string; 
}

interface PremiumUser extends User{
    membershipLevel?: string;
}

function printUserDetails(user: PremiumUser): void {
    
    console.log (`${user.id} ${user.name} ${user.email} ${user.membershipLevel}`);
}   

const premiumUser: PremiumUser = {
  id: 1,
  name: "Marios",
  email: "marios@panaska.com",
  membershipLevel: "Pro"
};

printUserDetails(premiumUser);
