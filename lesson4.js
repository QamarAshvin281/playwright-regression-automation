let distanceCompleted = true;
let finishTime = 250;

if (distanceCompleted === true && finishTime <= 270) {
    console.log("You achieved your target!");
} else {
    console.log("Target not achieved.");
}


let hasMembership = false;
let hasInvitation = true;

if (hasMembership === true || hasInvitation === true) {
    console.log("Registration allowed.");
} else {
    console.log("Registration denied.");
}


let taskCompleted = false;

if (!taskCompleted) {
    console.log("Please complete the task.");
} else {
    console.log("Task completed!");
}


let age = 20;
let registered = true;
let specialExemption = false;

if ((age >= 18 && registered) || specialExemption) {
    console.log("You can participate.");
} else {
    console.log("You cannot participate.");
}


let score = 40;
let attendance = 70;

if (score >= 50 && attendance >= 80) {
    console.log("Passed!");
} else {
    console.log("Failed.");
}
