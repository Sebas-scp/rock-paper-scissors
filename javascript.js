function getComputerChoice(){
    //A random number between 1 and 3 will be stored on a integer variable
    let randomNumber = Math.floor((Math.random() * 3) + 1);

    //Each number will represent either "rock", "paper" or "scissors" values.
    switch(randomNumber){
        //The function will return the corresponding value 
        case 1: return "rock";
        case 2: return "paper";
        case 3: return "scissors";
        default: return "Wrong number";
    }
    
}

function getHumanChoice(){
    //The user will be prompted to pick a choice, this choice will be stored in a string variable
    let userChoice = prompt("Please pick a one: rock, paper or scissors","rock");

    //The function will return the corresponding choice
    return userChoice;
}

function playGame(){
    //Create 2 global int variables that store the scores of human and computer
    let humanScore = 0;
    let computerScore = 0;

    function playRound(computerChoice, humanChoice){
        //Take the computerChoice and humanChoice via parameters

        //Make human choice case insensitive
        let lowerHumanCoice = humanChoice.toLowerCase();

        //Pick a winner
        if(computerChoice === "rock" && lowerHumanCoice  === "paper"){
            //Increment the corresponding winner by 1
            humanScore++;
            
            //send the winner message
            console.log("   You are the winner! "+ lowerHumanCoice +" beats "+computerChoice);
        }
        else if(computerChoice === "paper" && lowerHumanCoice  === "scissors"){
            //Increment the corresponding winner by 1
            humanScore++;
            
            //send the winner message
            console.log("   You are the winner! "+ lowerHumanCoice +" beats "+computerChoice);
        }
        else if(computerChoice === "scissors" && lowerHumanCoice  === "rock"){
            //Increment the corresponding winner by 1
            humanScore++;
            
            //send the winner message
            console.log("   You are the winner! "+ lowerHumanCoice +" beats "+computerChoice);
        }
        else if(computerChoice === lowerHumanCoice){
            //This is the case were they both pick the same option
            //There is no winner, no score increment
            
            //send the winner message
            console.log("   Both picked "+ lowerHumanCoice +" there is no winner, try again!");
        }
        else{
            //If the humanChoice is not any of the winning words or the same choice, then the computer is the winner
            //Increment the corresponding winner by 1
            computerScore++;
            
            //send the winner message
            console.log("   You lose! "+ computerChoice +" beats "+ lowerHumanCoice);
        }
    }
    
    //Call the playRound function 5 times
    for(let round = 1; round != 6; ++round){
        console.log("****               Round "+round+"              ****")

        //Call the choices at the begining of the loop to reset them
        const computerChoice = getComputerChoice();
        const humanChoice = getHumanChoice();

        //Having set the variables play the round
        playRound(computerChoice,humanChoice);

        //Show the current scores
        console.log("****           Current scores:             ****");
        console.log("   Computer score: "+ computerScore);
        console.log("   Your score: "+ humanScore);
    }
    console.log((computerScore > humanScore)? "Too bad, you lost, try again" : "You win! Congratulations!");
}

playGame();