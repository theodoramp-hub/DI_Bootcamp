function getRandomNumberElement(items: number[]): number {
    let randomIndex = Math.floor(Math.random() * items.length);
    return items[randomIndex];
}

let numbers = [1, 5, 7, 4, 2, 9];
console.log(getRandomNumberElement(numbers));


function getRandomStringElement(items: string[]): string {
    let randomIndex = Math.floor(Math.random() * items.length);
    return items[randomIndex];
}

let colors = ["red", "green", "blue"];
console.log(getRandomStringElement(colors));

function identity<T>(arg: T[]): T {
    let randomIndex = Math.floor(Math.random() * arg.length);
    return arg
}

let number = identity(5); // Type is number
console.log(number);

funtion printElements(items: any[]): any {
    let 
}