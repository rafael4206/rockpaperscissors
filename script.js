let humanScore = 0;
let computerScore=0;

function getComputerChoice(){//func to get computer turn//
    rand = Math.random()
    const x = 100*rand;
    if (x< 33.3){
        console.log("Computer : rock")
        return("rock")
    }
    if (x> 33.3 && x<66.7){
        console.log("Computer : paper")
        return("paper")
    }if(x>66.7){
        console.log("Computer : scissors")
        return("scissors")
    }
}

function getPlayerChoice(){//funct to get human player turn//
    player_choice = prompt("Rock(r), paper(p) or scissors(s)?: ")
    if (player_choice==="r"){
        console.log("You : rock");
        return("rock")
    }
    else if (player_choice==="p"){
        console.log("You : paper");
        return("paper")
    }
    else if (player_choice==="s"){
        console.log("You : scissors");
        return("scissors")
    }else{getPlayerChoice()}
}
function playRound(){//initiate round//
    
    player = getPlayerChoice()
    computer = getComputerChoice()

    if(player===computer){
        console.log("TIE")
        playRound()
    }
    else if(player==="rock"&&computer==="paper"){
        computerScore ++
        console.log("Player: "+humanScore +", Computer: "+computerScore+"| Computer wins")

    }
    else if(player==="rock"&&computer==="scissors"){
        humanScore ++
        console.log("Player: "+humanScore +", Computer: "+computerScore+"| Player wins")
    }
    else if(player==="paper"&&computer==="rock"){
        humanScore ++
        console.log("Player: "+humanScore +", Computer: "+computerScore+"| Player wins")
    }
    else if(player==="paper"&&computer==="scissors"){
        computerScore ++
        console.log("Player: "+humanScore +", Computer: "+computerScore+"| Computer wins")
    }
    else if(player==="scissors"&&computer==="rock"){
        computerScore ++
        console.log("Player: "+humanScore +", Computer: "+computerScore+"| Computer wins")
    }
    else if(player==="scissors"&&computer==="paper"){
        humanScore ++
        console.log("Player: "+humanScore +", Computer: "+computerScore+"| Player wins")
    }
}
function playGame(){//initiate game//
    i=0
    while(i<5){
        playRound();
        i++;
    }
    if(humanScore>computerScore){
        console.log("Player won "+humanScore+":"+computerScore+" against Computer")
    }else{console.log("Computer won "+humanScore+":"+computerScore+" against Player")}
}
playGame();

