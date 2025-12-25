let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll('.choice');
const msg = document.querySelector('#msg');

const userScorePara = document.querySelector('#user-score');
const compScorePara = document.querySelector('#comp-score');

const drawGame = () =>{
    console.log("Game Drawn! No one wins.");
    msg.innerText = "Game Drawn! Play Again.";
     msg.style.backgroundColor = "rgb(14, 3, 66)";
};

const showWinner = (userWin, userChoice, compChoice) =>{
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        console.log("Angel Wins!");
        msg.innerText = `Angel Wins, Congratulations! Angel's ${userChoice} beats Devil's ${compChoice}.`;
        msg.style.backgroundColor = "green";

    }else{
        compScore++;
        compScorePara.innerText = compScore;
        console.log("Devil Wins!");
        msg.innerText = `Devil Wins! Devil's ${compChoice} beats Angel's ${userChoice}.`;
        msg.style.backgroundColor = "red";
    }
};

const genCompChoice = () =>{
    const options = ["smile","love","anger"];
    const randIdx = Math.floor(Math.random()*3);
    return options[randIdx];
}
const playGame = (userChoice) =>{
console.log("Angel Choice: ", userChoice); 
const compChoice = genCompChoice();
console.log("Devil Choice: ", compChoice);


if(userChoice === compChoice){
    //DrawGame
    drawGame();

}else{
    let userWin = true;
    if(userChoice === "smile"){
        //love,anger
        userWin = compChoice === "love"? false:true;
    }else if(userChoice === "love"){
        //smile, anger
        userWin = compChoice === "anger"? false:true;
    }
    else{
        //smile, love
        userWin = compChoice === "smile"? false:true;
    }
    showWinner(userWin , userChoice, compChoice);
}
};

choices.forEach((choice) =>
{
    choice.addEventListener("click",() =>
    {
        const userChoice = choice.getAttribute("id");
        
        playGame(userChoice);
    });
});