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
