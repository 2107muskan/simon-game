
var buttonColors=["red","blue","green","yellow"];
var gamePattern=[];
var userClickedPattern=[];
var start=false;
var level=0;

function startOver(){
    level=0;
    gamePattern=[];
    start=false;
}

$(document).keypress(function(){
    if(!start){
        $("h1").text("level " + level);
    nextSequence();
    start=true;
    }
});


    
$(".btn").click(function(){
    var userChosenColor=$(this).attr("id");
    userClickedPattern.push(userChosenColor);
    playSound(userChosenColor);
    animatePress(userChosenColor);
    checkAnswer((userClickedPattern.length)-1);
});

function checkAnswer(currentLevel){
    if(userClickedPattern[currentLevel]===gamePattern[currentLevel]){
      console.log("sucess");
      if(userClickedPattern.length===gamePattern.length){
        setTimeout(function(){
            nextSequence()
        }, 1000);
      }  
    }
    else{
        console.log("wrong");
        var audio=new Audio("sound/wrong.mp3");
        audio.play();

        setTimeout( function(){
            $(document).addClass("game-over")
        },200);

        $("h1").text("Game Over,Press Any Key to Restart");
        startOver();
       
    }


}



function nextSequence(){

    userClickedPattern=[];
    level++;
    $("h1").text("level "+level);
var randomNumber=Math.floor(Math.random()*4);
var randomChosenColor=buttonColors[randomNumber];
gamePattern.push(randomChosenColor);
$("#"+ randomChosenColor).delay(30).fadeOut().fadeIn();
playSound(randomChosenColor);
}


function playSound(name){
var audio = new Audio("sounds/" + name + ".mp3");
audio.play();
}

function animatePress(currentColor){
   $("#" + currentColor).addClass("pressed");

   setTimeout(function(){
    $("#" + currentColor).removeClass("pressed");
   }, 100);
}




