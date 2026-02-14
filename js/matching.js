const board = document.getElementById("gameBoard");
const counter = document.getElementById("loveCounter");

const images = [
  "photo1.jpeg","photo2.jpeg","photo3.jpeg","photo4.jpeg","photo5.jpeg",
  "photo6.jpeg","photo7.jpeg","photo8.jpeg","photo9.jpeg","photo10.jpeg"
];

let cardsArray = [...images, ...images];
cardsArray.sort(() => 0.5 - Math.random());

let firstCard=null;
let secondCard=null;
let lockBoard=false;
let matchedPairs=0;

/* CREATE CARDS */
cardsArray.forEach(img=>{

  const card=document.createElement("div");
  card.classList.add("card");
  card.dataset.image=img;
  card.innerHTML="<span>?</span>";

  card.addEventListener("click",()=>{

    if(lockBoard) return;
    if(card.classList.contains("matched")) return;

    card.innerHTML=`<img src="../assets/images/photos/${img}">`;

    if(!firstCard){
        firstCard=card;
    }
    else{
        secondCard=card;
        lockBoard=true;

        if(firstCard.dataset.image===secondCard.dataset.image){

            firstCard.classList.add("matched");
            secondCard.classList.add("matched");

            matchedPairs++;
            updateCounter();

            firstCard=null;
            secondCard=null;
            lockBoard=false;

            if(matchedPairs===5){
                setTimeout(()=>{
                    alert("Half Love Collected maaa ❤️");
                },300);
            }

            if (matchedPairs === 10) {
    showNextStagePopup();
}


        }else{

            setTimeout(()=>{
                firstCard.innerHTML="<span>?</span>";
                secondCard.innerHTML="<span>?</span>";
                firstCard=null;
                secondCard=null;
                lockBoard=false;
            },900);

        }
    }

  });

  board.appendChild(card);
});

/* COUNTER */
function updateCounter(){
  counter.innerText=
  `${matchedPairs} / 10 Love Collected ❤️`;
}

/* COMPLETION */
function completeGame(){

    // Create overlay
    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.background = "rgba(0,0,0,0.7)";
    overlay.style.display = "flex";
    overlay.style.justifyContent = "center";
    overlay.style.alignItems = "center";
    overlay.style.zIndex = "9999";

    // Create popup box
    const popup = document.createElement("div");
    popup.style.background = "white";
    popup.style.padding = "40px";
    popup.style.borderRadius = "20px";
    popup.style.textAlign = "center";

    popup.innerHTML = `
        <h2 style="color:#ff2e75; margin-bottom:20px;">
            Next stage ki veldama maa? ❤️
        </h2>
        <button id="nextBtn" style="
            padding:12px 30px;
            background:#ff2e75;
            color:white;
            border:none;
            border-radius:30px;
            font-size:16px;
            cursor:pointer;">
            Haa nanna ❤️
        </button>
    `;

    overlay.appendChild(popup);
    document.body.appendChild(overlay);

    // Button click action
    document.getElementById("nextBtn").addEventListener("click", function(){

        // 🔓 Unlock second task
        localStorage.setItem("task1Completed", "true");

        window.location.href = "surprises.html";
    });
}



/* BUTTON FLOWS */
function confirmNext(){
  document.getElementById("successPopup")
  .classList.add("hidden");

  document.getElementById("nextPopup")
  .classList.remove("hidden");
}

/* HEART ZOOM + REDIRECT */
function goToSurprises(){

  const heart=document.createElement("div");
  heart.className="zoom-heart";
  heart.innerText="💘";
  document.body.appendChild(heart);

  setTimeout(()=>{
    window.location.href="surprises.html";
  },900);
}
function showNextStagePopup() {

    localStorage.setItem("task1Completed", "true");

    const popup = document.createElement("div");
    popup.style.position = "fixed";
    popup.style.top = "0";
    popup.style.left = "0";
    popup.style.width = "100%";
    popup.style.height = "100%";
    popup.style.background = "rgba(0,0,0,0.7)";
    popup.style.display = "flex";
    popup.style.flexDirection = "column";
    popup.style.justifyContent = "center";
    popup.style.alignItems = "center";
    popup.style.zIndex = "999";

    popup.innerHTML = `
        <h2 style="color:white; margin-bottom:20px;">
            Next stage ki veldama maa? ❤️
        </h2>
        <button id="nextBtn" style="
            padding:12px 30px;
            background:#ff4e8b;
            color:white;
            border:none;
            border-radius:30px;
            font-size:16px;
            cursor:pointer;">
            Haa nanna ❤️
        </button>
    `;

    document.body.appendChild(popup);

    document.getElementById("nextBtn").addEventListener("click", function() {
        window.location.href = "surprises.html";
    });
}
