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
    console.log("Great! You have selected the Easy difficulty level.");
    console.log("Let's start the game!");
    break;
  case "2":
    guessLimit = 5;
    console.log("Great! You have selected the Medium difficulty level.");
    console.log("Let's start the game!");
    break;
  case "3":
    guessLimit = 3;
    console.log("Great! You have selected the Hard difficulty level.");
    console.log("Let's start the game!");
    break;
}

rl.close();
