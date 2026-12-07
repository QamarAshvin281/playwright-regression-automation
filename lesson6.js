function sayHello() {
    console.log("Hello!");
}

sayHello();
sayHello();
sayHello();


function sayHello(name) {
    console.log("Hello, " + name + "!");
}

sayHello("Ali");
sayHello("Sarah");
sayHello("John");


function greetUser(name, age) {
    console.log(name + " is " + age + " years old.");
}

greetUser("Ali", 25);
greetUser("Sarah", 30);


function addNumbers(a, b) {
    return a + b;
}

let result = addNumbers(5, 3);

console.log(result);


function addNumbers(a, b) {
    return a + b;
}

console.log(addNumbers(10, 20));
console.log(addNumbers(7, 4));
console.log(addNumbers(100, 50));


function checkAge(age) {
    if (age >= 18) {
        return "You are old enough.";
    } else {
        return "You are not old enough yet.";
    }
}

console.log(checkAge(25));
console.log(checkAge(16));
console.log(checkAge(18));


function calculatePace(distance, minutes) {
    return minutes / distance;
}

console.log(calculatePace(10, 50)); // Expected: 5
console.log(calculatePace(5, 30));  // Expected: 6
console.log(calculatePace(21.1, 120)); // Expected: about 5.69


function calculatePace(distance, minutes) {
    let pace = minutes / distance;

    let wholeMinutes = Math.floor(pace);
    let seconds = Math.round((pace - wholeMinutes) * 60);

    if (seconds === 60) {
        wholeMinutes = wholeMinutes + 1;
        seconds = 0;
    }

    let formattedSeconds = seconds.toString().padStart(2, "0");

    return wholeMinutes + ":" + formattedSeconds;
}

console.log(calculatePace(10, 50));
console.log(calculatePace(5, 30));
console.log(calculatePace(21.1, 120));
