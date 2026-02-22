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


getComputerChoice();