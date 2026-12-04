type User = {
 type: 'user';
 name: string;
 age: number;
};

type Product = {
 type: 'product';
 id: number;
 price: number;
};

type Order = {
 type: 'order';
 orderId: string;
 amount: number;
};


function handleData (data: (User | Product | Order)  []): string []{
  const results: string[] = [];
  for (const item of data) {
    if (item.type === 'user') {
        results.push(`Hello, ${item.name}! You are ${item.age} years old.`);
    } else if (item.type === 'product') {
        results.push(`Product data: ${item.id}, ${item.price}`);
    } else if (item.type === 'order') {
        results.push(`Order data: ${item.orderId}, ${item.amount}`);
    } else {
        results.push("Unknown data type.");
    }
  }

  return results;
}

console.log(handleData([
    { type: 'user', name: 'Theodora', age: 46 },
    { type: 'product', id: 79436, price: 25},
    { type: 'order', orderId: 'O123', amount: 50 }
]));