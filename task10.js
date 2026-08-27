// Task 10: Promise-based timer checker.

function checkTimeLeftPromise(seconds) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!Number.isFinite(seconds) || seconds < 0) {
                reject(new Error("Seconds must be a non-negative number"));
                return;
            }

            resolve(seconds);
        }, 100);
    });
}

checkTimeLeftPromise(5)
    .then(secondsLeft => {
        console.log(`${secondsLeft} second(s) remain`);
    })
    .catch(error => {
        console.error(`Error: ${error.message}`);
    });