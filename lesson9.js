let runner = {
    name: "Sarah",
    personalBest: "4:25:11"
};

runner.personalBest = "4:20:00";

console.log(runner.personalBest);

runner.club = "KJ Run Club";

console.log(runner.club);

let runners = [
    {
        name: "Ali",
        personalBest: "1:57:47"
    },
    {
        name: "Sarah",
        personalBest: "2:05:30"
    },
    {
        name: "John",
        personalBest: "1:50:20"
    }
];

console.log(runners[0].name);
console.log(runners[1].personalBest);

let runners2 = [
    { name: "Mira", distance: 10 },
    { name: "Daniel", distance: 21.1 },
    { name: "Aina", distance: 42.2 }
];

for (let i = 0; i < runners2.length; i++) {
    console.log(runners2[i].name);
}

for (let i = 0; i < runners2.length; i++) {
    console.log(
        runners2[i].name + " ran " +
        runners2[i].distance + " km"
    );
}