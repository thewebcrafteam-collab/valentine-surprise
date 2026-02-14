let count=0;

function checkAnswer(){

let ans=document
.getElementById("answer")
.value
.toLowerCase()
.replace(/\s/g,'');

if(ans==="charithabalaji"){

document.getElementById("popup1").style.display="flex";

}else{

count++;

document.getElementById("msg").innerHTML=
"maaaaa naa name telida 😢 <br> Hint: ournames <br> naa name marchipoyava maa – "+count;

}

}

function openConfirm(){
document.getElementById("popup1").style.display="none";
document.getElementById("popup2").style.display="flex";
}

/* IMPORTANT REDIRECT */

function goNext(){

window.location.href="pages/mystery-box.html";

}
