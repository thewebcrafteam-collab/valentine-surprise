const text = document.getElementById("teaseText");
const btn = document.getElementById("teaseBtn");

setTimeout(()=>{
    text.innerText = "Maaa anthe maa inka ❤️";
    text.style.opacity = 1;
},500);

setTimeout(()=>{
    text.style.opacity = 0;
},3000);

setTimeout(()=>{
    btn.style.display = "inline-block";
},4000);

function showNext(){
    text.innerText = "Inka undile maa ❤️😂";
    text.style.opacity = 1;
    btn.style.display = "none";

    setTimeout(()=>{
        window.location.href = "proposal.html";
    },2500);
}
