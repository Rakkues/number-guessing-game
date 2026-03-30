import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

console.log("Welcome to the Number Guessing Game!");
console.log("I'm thinking of a number between 1 and 100.");
console.log("You have 5 chances to guess the correct number\n");

const randNumber = Math.floor(Math.random() * 100) + 1;
const selection = await rl.question(
  "Please select the difficulty level:\n1. Easy (10 chances)\n2. Medium (5 chances)\n3. Hard (3 chances)\n\nEnter your choice: ",
);

let guessLimit;
switch (selection) {
  case "1":
    guessLimit = 10;
    console.log();
    console.log("Great! You have selected the Easy difficulty level.");
    console.log("Let's start the game!");
    break;
  case "2":
    guessLimit = 5;
    console.log();
    console.log("Great! You have selected the Medium difficulty level.");
    console.log("Let's start the game!");
    break;
  case "3":
    guessLimit = 3;
    console.log();
    console.log("Great! You have selected the Hard difficulty level.");
    console.log("Let's start the game!\n");
    break;
}

let attemptCount = 1;
await guessLoop(randNumber, attemptCount);

async function guessLoop(randNumber, attemptCount) {
  const userGuess = await rl.question("Enter your guess: ");

  if (attemptCount < guessLimit) {
    if (Number(userGuess) === randNumber) {
      console.log(
        `Congratulations! You guessed the correct number in ${attemptCount} attempts`,
      );
      rl.close();
    } else if (Number(userGuess) < randNumber) {
      console.log(`Incorrect! The number is greater than ${userGuess}`);
      console.log();

      attemptCount++;
      await guessLoop(randNumber, attemptCount);
    } else if (Number(userGuess) > randNumber) {
      console.log(`Incorrect! The number is less than ${userGuess}`);
      console.log();

      attemptCount++;
      await guessLoop(randNumber, attemptCount);
    }
  } else {
    console.log(`You failed to guess the number. The number was ${randNumber}`);
    console.log();
    rl.close();
  }
}
