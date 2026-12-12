let audiox=new Audio();
let flagPlay=false;
$header = document.querySelector("header"),
$nav = document.querySelector("nav"),
$main = document.querySelector("main"),
$barra = document.querySelector(".bar_vol");

function startFadeOut(audio) {
    /* const audio = document.getElementById("myAudio"); */
    const fadeDuration = 1000; // 2 seconds
    const fadeStep = 0.01; // Decrease volume by 0.05 each step
    const fadeInterval = fadeDuration / (audio.volume / fadeStep);

    // Ensure audio starts playing and is at a visible volume
/*     if (audio.paused) {
        audio.volume = 1;
        audio.play();
    } */
    
    const fadeAudio = setInterval(function () {
        if (audio.volume > fadeStep) {
            audio.volume -= fadeStep;
        } else {
            // Stop the interval and pause the audio when volume is effectively zero
            clearInterval(fadeAudio);
            audio.volume = 0;
            audio.pause();
            audio.currentTime=0;
            audio.volume = 1;
        }
    }, fadeInterval);
}

function play(url){
  audiox.pause();
  audiox=new Audio("audios/"+url+".mp3");
  audiox.volume = $barra.value;
  audiox.play();
/*   if(flagPlay){startFadeOut(before_audio);} */
  flagPlay=true;
/*   before_audio=audiox; */
}

function stopSFX(){
  if(flagPlay){
    startFadeOut(audiox);
    flagPlay=false; 
  }
}

 document.addEventListener(
    "input",
    (e) => {
      if (e.target.matches(".bar_vol")) {
        audiox.volume = e.target.value;
		//audioControls(e.target.value,true);
      }
    },
    true
    );

document.addEventListener("keydown", function(e){
  var codigo= e.key;
  if (codigo==" ") {
    e.preventDefault();
    stopSFX();
  }
    if (codigo=="n"||codigo=="N") {
    e.preventDefault();
    if ($header.style.opacity=="0") {
       $header.style.opacity=1;
       $header.style.transform="translateY(0)";
       $main.style.transform="translateY(0)";
     } else {
       $main.style.transform="translateY(-50px)";
       $header.style.transform="translateY(-50px)";
       $header.style.opacity=0;
     }
  }
});

function cambiaSRC(changeSRC) {
  let url="audios/music/";  
  $audioMP3.src=url+changeSRC+".mp3";
  $audioMP3.play();
  $listmp3.style.transform="translateY(-50px)";
  $listmp3.style.opacity=0;
}
