
let runners = ["Ali", "Sarah", "John", "Mira", "Adam"];

console.log(runners);

console.log(runners[0]);
console.log(runners[1]);
console.log(runners[2]);

console.log(runners.length);

for (let i = 0; i < runners.length; i++) {
    console.log(runners[i]);
}

runners.push("Qamar","Aiman");

console.log(runners);

runners[1] = "Sara";

console.log(runners);

runners.pop();

console.log(runners);

let distances = [5, 10, 21.1, 42.2];

// Print the first distance
console.log(distances[0]);

// Add another distance: 15
distances.push(15);

console.log(distances);

// Print the total number of distances
console.log(distances.length);

// Use a for loop to print every distance
for (let i = 0; i < distances.length; i++) {
    console.log(distances[i]);
}


function printDistances(distances) {
    // Write your for loop here
    for (let i = 0; i < distances.length; i++) {
        console.log(distances[i]);
    }
}

printDistances([5, 10, 21.1, 42.2]);

