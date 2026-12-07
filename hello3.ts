function greet(name: string): string {
    return "Hello, " + name;
}

console.log(greet("Qamar"));

function calculateTotal(price: number, quantity: number): number {
    return price * quantity;
}

console.log(calculateTotal(10, 3));

function greet1(name: string, title?: string): string {
    if (title) {
        return "Hello, " + title + " " + name;
    }

    return "Hello, " + name;
}

console.log(greet1("Qamar"));
console.log(greet1("Qamar", "Dr."));

function calculatePrice(price: number, discount?: number): number {
    if (discount !== undefined) {
        return price - discount;
    }

    return price;
}

console.log(calculatePrice(100));
console.log(calculatePrice(100, 20));

const add = (a: number, b: number): number => {
    return a + b;
};

console.log(add(5, 10));

const multiply = (a: number, b: number): number => a * b;

console.log(multiply(5, 10));