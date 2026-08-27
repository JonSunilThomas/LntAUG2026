// Task 5: Cancel a command-line countdown by typing "cancel".

const duration = Number.parseInt(process.argv[2], 10) || 10;
let secondsLeft = duration;
let countdown;

if (duration <= 0) {
    console.log("Please provide a countdown duration greater than 0.");
    process.exitCode = 1;
} else {
    console.log(`Countdown started for ${duration} second(s). Type "cancel" to stop.`);

    countdown = setInterval(() => {
        secondsLeft -= 1;
        console.log(`${secondsLeft} second(s) left`);

        if (secondsLeft === 0) {
            clearInterval(countdown);
            console.log("Time's up!");
            process.stdin.pause();
        }
    }, 1000);

    process.stdin.setEncoding("utf8");
    process.stdin.on("data", input => {
        if (input.trim().toLowerCase() === "cancel") {
            clearInterval(countdown);
            console.log("Countdown cancelled.");
            process.stdin.pause();
        }
    });
}