let runners = [
    { name: "Mira", time: 115 },
    { name: "Daniel", time: 125 },
    { name: "Aina", time: 110 },
    { name: "Jason", time: 130 }
];

for (let i = 0; i < runners.length; i++) {
    if (runners[i].time < 120) {
        console.log(runners[i].name);
    }
}

for (let i = 0; i < runners.length; i++) {
    if (runners[i].time < 120) {
        console.log(runners[i].name + " met the target!");
    } else {
        console.log(runners[i].name + " did not meet the target.");
    }
}