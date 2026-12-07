let distances = [5, 10, 21.1, 42.2];

let metres = distances.map(function(distance) {
    return distance * 1000;
});

console.log(metres);


let newDistances = distances.map(function(distance) {
    return distance + 1;
});

console.log(newDistances);


let longRuns = distances.filter(function(distance) {
    return distance >= 20;
});

console.log(longRuns);

console.log("Original distances:", distances);
console.log("Distances in metres:", metres);
console.log("Long runs:", longRuns);


let times = [30, 55, 120, 45, 180];

// Task 1: Use map() to convert every time
// from minutes into seconds.
let seconds = times.map(function(time) {
    return time * 60;
});

// Task 2: Use filter() to select only times
// that are 60 minutes or more.
let longTimes = times.filter(function(time) {
    return time >= 60;
});

let shortTimes = times.filter(function(time) {
    return time < 60;
});
    
console.log("Original times:", times);
console.log("Times in seconds:", seconds);
console.log("Long times:", longTimes);
console.log("Short times:", shortTimes);