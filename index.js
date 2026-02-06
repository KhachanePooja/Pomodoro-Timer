const StartE1 = document.getElementById("start");
const StopE1= document.getElementById("stop");
const Reset1 = document.getElementById("reset");
const Timer1 = document.getElementById("timer");

let interval;
let timeLeft =1500;

function updateTimer(){
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    let formattedTime = `${minutes.toString().padStart(2 ,"0")}:${seconds.toString().padStart(2,"0")}`;

     Timer1.innerHTML = formattedTime 
}


function StartTimer () {
    
    interval = setInterval(()=>{
        timeLeft--;

        updateTimer();
           if (timeLeft === 0) {
            clearInterval(interval);
            alert("Time's Up!")
            timeLeft = 1500;
           }
           
    }, 1000)

}

function StopTimer (){
    
clearInterval(interval)
    
}
function ResetTimer (){
   clearInterval(interval);
   timeLeft = 1500;
   updateTimer()

    
}



StartE1.addEventListener('click', StartTimer);
StopE1.addEventListener('click',StopTimer);
Reset1.addEventListener('click',ResetTimer);


