// Get score from local storage and turn it into a JavaScript object using
// JSON.parse
let score = JSON.parse(localStorage.getItem('score'));
// Check if object exists or not
if (!score) {
    score = {wins: 0, losses: 0, ties: 0};
}

// Play whenever the rock, paper, or scissors buttons are clicked
document.querySelector('.js-rock-button').addEventListener(
    'click', () => { playGame('rock'); }
)

document.querySelector('.js-paper-button').addEventListener(
    'click', () => { playGame('paper'); }
)

document.querySelector('.js-scissors-button').addEventListener(
    'click', () => { playGame('scissors'); }
)

// Reset the score to zero
document.querySelector('.js-reset-button').addEventListener(
    'click', () => { resetResult(); }
)


function playGame (playerMove){
    const computerMove = generateMove();

    // Check whether user won, lost, or tied
    const result = compareMoves(playerMove, computerMove);

    // Show result on webpage
    document.querySelector('.outcome').innerHTML = result;

    // Show user and computer moves on webpage
    document.querySelector('.moves').innerHTML = showMoves(playerMove, computerMove);

    // Show scores on webpage
    document.querySelector('.counter').innerHTML = updateResult(result, score);
    
}

// Computer randomly choosing a move
function generateMove () {
    const moveNum = Math.floor(Math.random() * 3);

    if (moveNum === 0) {
        return 'rock';
    }
    else if (moveNum === 1) {
        return 'paper';
    }
    else if (moveNum === 2) {
        return 'scissors';
    }
}

function compareMoves (playerMove, computerMove) {
    if (playerMove === 'rock'){
        if (computerMove === 'rock'){
            return "It's a Tie 🍀";
        }
        else if (computerMove === 'paper'){
            return "You Lost 💔";
        }
        else if(computerMove === 'scissors'){
            return "You Won 🥳";
        }
    }
    else if (playerMove === 'paper'){
        if (computerMove === 'rock'){
            return "You Won 🥳";
        }
        else if (computerMove === 'paper'){
            return "It's a Tie 🍀";
        }
        else if(computerMove === 'scissors'){
            return "You Lost 💔";
        }
    }
    else if( playerMove === 'scissors'){
        if (computerMove === 'rock'){
            return "You Lost 💔";
        }
        else if (computerMove === 'paper'){
            return "You Won 🥳";
        }
        else if(computerMove === 'scissors'){
            return "It's a Tie 🍀";
        }
    }
}

function showMoves (playerMove, computerMove) {
    let player;
    let computer;

    if (playerMove === 'rock') {
        player = '✊';
    }
    else if (playerMove === 'paper') {
        player = '✋';
    }
    else if (playerMove === 'scissors') {
        player = '✌';
    }

    if (computerMove === 'rock') {
        computer = '✊';
    }
    else if (computerMove === 'paper') {
        computer = '✋';
    }
    else if (computerMove === 'scissors') {
        computer = '✌';
    }

    return `player ${player} | ${computer} computer`;
}

// Increment score from the score object
function updateResult (result, score) {
    if (result === "You Won 🥳") {
        score.wins++;
    }
    else if(result === "You Lost 💔") {
        score.losses++;
    }
    else if(result === "It's a Tie 🍀") {
        score.ties++;
    }

    // Update the score in the local storage and casting the score object
    // into a string using JSON.stringify
    localStorage.setItem('score', JSON.stringify(score));

    return `wins: ${score.wins}, losses: ${score.losses}, ties: ${score.ties}`;
}

// Reset score results and delete score data
function resetResult () {
    score.wins = 0;
    score.losses = 0;
    score.ties = 0;

    localStorage.removeItem('score');

    document.querySelector('.counter')
        .innerHTML = `wins: 0, losses: 0, ties: 0`;
}