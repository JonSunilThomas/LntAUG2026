// Task 7: Countdown with an intentional logic bug for debugging practice.

let secondsLeft = 3;
const countdown = setInterval(() => {
    console.log(`${secondsLeft} second(s) left`);
    secondsLeft -= 1;

    // BUG: this condition is reversed, so the interval never stops at zero.
    // Debug with: node --inspect task7.js, or add a breakpoint in VS Code.
    // Fix: use secondsLeft <= 0, then clear the interval.
    if (secondsLeft < 0) {
        clearInterval(countdown);
        console.log("Time's up!");
    }
}, 1000);