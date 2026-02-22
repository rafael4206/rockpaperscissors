function getComputerChoice(){//func to get computer turn//
    rand = Math.random()
    const x = 100*rand;
    console.log(x);
    if (x< 33.3){
        console.log("rock")
        return("rock")
    }
    if (x> 33.3 && x<66.7){
        console.log("paper")
        return("paper")
    }if(x>66.7){
        console.log("scissors")
        return("scissors")
    }

}

function getPlayerChoice(){//funct to get human player turn//
    player_choice = prompt("Rock(r), paper(p) or scissors(s)?: ")
    if (player_choice==="r"){
        console.log("rock");
        return("rock")
    }
    else if (player_choice==="p"){
        console.log("paper");
        return("paper")
    }
    else if (player_choice==="s"){
        console.log("scissors");
        return("scissors")
    }else{getPlayerChoice()}
}
getPlayerChoice();
