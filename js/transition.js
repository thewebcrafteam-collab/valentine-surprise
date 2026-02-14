function startTransition(){

// Create growing heart
const heart = document.createElement("div");
heart.innerHTML = "💘";
heart.style.position = "fixed";
heart.style.fontSize = "40px";
heart.style.left = "50%";
heart.style.top = "50%";
heart.style.transform = "translate(-50%,-50%) scale(1)";
heart.style.transition = "all 4s ease";
heart.style.zIndex = "999";

document.body.appendChild(heart);

// Grow animation
setTimeout(()=>{
heart.style.fontSize = "300px";
heart.style.opacity = "0";
},100);

// Redirect after 4 sec cinematic
setTimeout(()=>{
window.location.href = "surprises.html";
},4000);

}
