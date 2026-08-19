//Create 2 global int variables that store the scores of human and computer
let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
    //A random number between 1 and 3 will be stored on a integer variable
    let randomNumber = Math.floor((Math.random() * 3) + 1);

    //Each number will represent either "rock", "paper" or "scissors" values.
    switch(randomNumber){
        //The function will return the corresponding value 
        case 1: {console.log("rock"); return "rock";}
        case 2: {console.log("paper"); return "paper";}
        case 3: {console.log("scissors"); return "scissors";}
        default: {console.log("Wrong number"); return "Wrong number";}
    }
    
}

function getHumanChoice(){
    //The user will be prompted to pick a choice, this choice will be stored in a string variable
    let userChoice = prompt("Please pick a one: rock, paper or scissors");

    //The function will return the corresponding choice
    return userChoice;
}

function playRound(computerChoice, humanChoice){
    //Take the computerChoice and humanChoice via parameters

    //Make human choice case insensitive
    let lowerHumanCoice = humanChoice.toLowerCase();

    //Pick a winner
    if(computerChoice === "rock" && lowerHumanCoice  === "paper"){
        //Increment the corresponding winner by 1
        humanScore++;
        
        //send the winner message
        console.log("You are the winner! "+ lowerHumanCoice +" beats "+computerChoice);
    }
    else if(computerChoice === "paper" && lowerHumanCoice  === "scissors"){
        //Increment the corresponding winner by 1
        humanScore++;
        
        //send the winner message
        console.log("You are the winner! "+ lowerHumanCoice +" beats "+computerChoice);
    }
    else if(computerChoice === "scissors" && lowerHumanCoice  === "rock"){
        //Increment the corresponding winner by 1
        humanScore++;
        
        //send the winner message
        console.log("You are the winner! "+ lowerHumanCoice +" beats "+computerChoice);
    }
    else if(computerChoice === lowerHumanCoice){
        //This is the case were they both pick the same option
        //There is no winner, no score increment
        
        //send the winner message
        console.log("Both picked "+ lowerHumanCoice +" there is no winner, try again!");
    }
    else{
        //If the humanChoice is not any of the winning words or the same choice, then the computer is the winner
        //Increment the corresponding winner by 1
        computerScore++;
        
        //send the winner message
        console.log("You lose! "+ computerChoice +" beats "+ lowerHumanCoice);
    }
}

