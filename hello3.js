"use strict";
function greet(name) {
    return "Hello, " + name;
}
console.log(greet("Qamar"));
function calculateTotal(price, quantity) {
    return price * quantity;
}
console.log(calculateTotal(10, 3));
function greet1(name, title) {
    if (title) {
        return "Hello, " + title + " " + name;
    }
    return "Hello, " + name;
}
console.log(greet1("Qamar"));
console.log(greet1("Qamar", "Dr."));
function calculatePrice(price, discount) {
    if (discount) {
        return price - discount;
    }
    return price;
}
console.log(calculatePrice(100));
console.log(calculatePrice(100, 0));
const add = (a, b) => {
    return a + b;
};
console.log(add(5, 10));
const multiply = (a, b) => a * b;
console.log(multiply(5, 10));
