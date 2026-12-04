let before_audio, audiox=new Audio();
let flagPlayMp3, flagPlay=false, liNav=0;
const $btnPlay = document.querySelector(".small-button"),
$btnPause = document.querySelector(".btn-effects"),
$audioMP3 = document.querySelector(".cont_audio audio"),
$link_audio = document.querySelector(".link_audio"),
$listmp3 = document.querySelector(".listmp3"),
$listLink = document.querySelectorAll(".listmp3 a"),
$header = document.querySelector("header"),
$nav = document.querySelector("nav"),
$main = document.querySelector("main"),
tabsArray = Array.from(document.querySelectorAll(".select-tab")),
tabsArray_0 = Array.from(document.querySelectorAll(".select-tab:not(:first-child)")),
contentArray = Array.from(document.querySelectorAll(".content-main")),
$barra = document.querySelector(".bar_vol"),
mQuery900 = window.matchMedia('(max-width: 900px)'),
mQuery500 = window.matchMedia('(max-width: 500px)');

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

//transicion <audio>
function stop(){
let audios=document.querySelectorAll("audio"),audioCurrent="";
  audios.forEach(audi=> {
    if (!audi.paused && audi.currentTime > 0 && audi.readyState > 2)
      {audioCurrent=audi;}
        });
  startFadeOut(audioCurrent);
}

function pause(){
  if(flagPlay&&!audiox.ended){
    if(audiox.paused){
      audiox.play();
    }else{
      audiox.pause();
    }
  } 
  //var audios = document.querySelectorAll("audio");
	//audios.forEach(audi=> {audi.pause();});
}

function end_audio(){
audio.addEventListener("ended",(e)=>{
  $btnPause.style.backgroundImage = 'url("img/stop.png")';
});
}

function stopAudio(){
let audi=document.querySelector(".cont_audio audio");
    if (!audi.paused && audi.currentTime > 0 && audi.readyState > 2)
      {startFadeOut(audi);}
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

    tabsArray.forEach(tab=> {
    tab.addEventListener('click',()=>{
     //if(tab.classList.contains("music")){$btnPause.classList.add('hidden');}
      //else $btnPause.classList.remove('hidden');
      tabsArray.forEach(t=>{
        t.classList.remove('bg-blue-200');
      });
      const currentTab = tabsArray.indexOf(tab);
      contentArray.forEach(content=>{
        if(contentArray.indexOf(content)===currentTab){
          content.classList.remove('hidden');
        }else if(contentArray.indexOf(content)!==currentTab){
          content.classList.add('hidden');
        }
      });
      tab.classList.add('bg-blue-200');
    });
  });

document.addEventListener("keydown", function(e){
  var codigo= e.key;
  if (codigo==" ") {
    e.preventDefault();
    stopSFX();
  }  

/*   if (!mQuery900.matches){
      if (codigo=="n"||codigo=="N") { //MENU_TOP
        e.preventDefault();
        if ($header.style.opacity=="0") {
          $header.style.opacity=1;
          $header.style.transform="translateY(0)";
          $main.style.transform="translateY(0)";
          // $main.style.height= "calc(100vh - (var(--header-nav-height)* 2))"; 
        } else {
          // $main.style.height= "calc(100vh - (var(--header-nav-height)* 3))"; 
          $main.style.transform="translateY(-50px)";
          $header.style.transform="translateY(-50px)";
          $header.style.opacity=0;
            $listmp3.style.transform="translateY(-50px)";
          $listmp3.style.opacity=0;
        }
      }
  }

  if (!mQuery500.matches){
		if (codigo=="m"||codigo=="M") { //MENU_BOTTOM
			e.preventDefault();
			if ($nav.style.opacity=="0") {
			   $nav.style.opacity=1;
			   $nav.style.transform="translateY(0)";
			   if (mQuery900.matches)
			   $main.style.height="calc(100vh - (var(--header-nav-height)* 3))";
			 } else {
			  if (mQuery900.matches)
			   $main.style.height="calc(100vh - (var(--header-nav-height)* 2))";
			   $nav.style.transform="translateY(50px)";
			   $nav.style.opacity=0;
			 }
		}
  } */

  if (!isNaN(codigo)&&codigo>0&&codigo<=liNav) {
    indexMenu(codigo);
  }
  
  if (codigo=="e"||codigo=="E") {
    e.preventDefault();
	indexSct(".section6");
  }

});

const indexSct = (idxSc)=>{
	if(document.querySelector(idxSc).classList.contains("hidden")){
	document.querySelectorAll(".content-main").forEach(section => {
      section.classList.add('hidden');
    });
    document.querySelector(idxSc).classList.remove('hidden');
	}else{
		document.querySelector(idxSc).classList.add('hidden');
		document.querySelector(".section1").classList.remove('hidden');
	}
}; 

const indexMenu = (idx)=>{
    document.querySelectorAll(".content-main").forEach(section => {
      section.classList.add('hidden');
        });
    document.querySelector(".section"+idx).classList.remove("hidden");
    document.querySelectorAll("nav ul li").forEach(index => {
      index.classList.remove('bg-blue-200');
    });
    document.querySelector(".li"+idx).classList.add('bg-blue-200');
}; 

$link_audio.addEventListener("click",(e) => {
  e.preventDefault();
  list_audio();
},true);

const list_audio = (e)=>{
  let trlate="50px";
  if (mQuery900.matches) {trlate="100px";}
    if ($listmp3.style.opacity=="0") {
       $listmp3.style.opacity=1;
       $listmp3.style.transform="translateY("+trlate+")";
       //$main.style.transform="translateY(0)";
     } else {
       //$main.style.transform="translateY(-50px)";
       $listmp3.style.transform="translateY(-50px)";
       $listmp3.style.opacity=0;
     }
}; 

function cambiaSRC(changeSRC) {
  let url="audios/music/";  
  $audioMP3.src=url+changeSRC+".mp3";
  $audioMP3.play();
  $listmp3.style.transform="translateY(-50px)";
  $listmp3.style.opacity=0;
}

$listLink.forEach((item)=>{
  item.addEventListener("click",(e)=>{
    e.preventDefault();
    stopAudio();
    setTimeout(() => {
      cambiaSRC(e.target.dataset.src);
    }, 1000);
    $link_audio.textContent=e.target.textContent;
  })
});

document.addEventListener("DOMContentLoaded",e=>{
  //$audioMP3.volume=0.5;
  liNav = document.querySelectorAll(".cont_nav ul li").length;
});