let age = 25;

console.log(age > 18);
console.log(age < 18);
console.log(age === 25);
console.log(age !== 25);

console.log(5 === "5");  // false
console.log(5 == "5");   // true


if (age >= 18) {
    console.log("You are eligible!");
}

if (age <= 18) {
    console.log("You are eligible!");
} else {
    console.log("You are not eligible yet.");
}


let time = 58;

if (time < 40) {
    console.log("Excellent!");
} else if (time <= 50) {
    console.log("Good job!");
} else {
    console.log("Keep practising!");
}
