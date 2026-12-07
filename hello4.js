"use strict";
async function greet() {
    return "Hello, Playwright!";
}
async function main() {
    const message = await greet();
    console.log(message);
}
main();
