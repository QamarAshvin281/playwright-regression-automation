async function greet(): Promise<string> {
    return "Hello, Playwright!";
}

async function main(): Promise<void> {
    const message = await greet();
    console.log(message);
}

main();
greet();