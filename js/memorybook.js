let currentPage = "cover";

function showPage(id){
    document.querySelectorAll(".page").forEach(p=>{
        p.classList.remove("active");
    });
    document.getElementById(id).classList.add("active");
    currentPage = id;
}

function openBook(){
    showPage("page1");
}

function checkAnswer(page, answer){

    const correctAnswers = {
        1: "C",
        2: "ALL",
        3: "A",
        4: "C",
        5: "ALL"
    };

    if(correctAnswers[page] === "ALL"){
        if(page === 5){
            showFinalPopup();
        }else{
            alert("Correct answer maa ❤️");
            showPage("page"+(page+1));
        }
        return;
    }

    if(answer === correctAnswers[page]){
        if(page === 5){
            showFinalPopup();
        }else{
            alert("Correct answer maa ❤️");
            showPage("page"+(page+1));
        }
    }else{
        alert("Marchipoyava maa 😢");
    }
}

function showFinalPopup(){

    localStorage.setItem("task2Completed", "true");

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
            Last stage ki ready naa maa? ❤️
        </h2>
        <button id="finalBtn" style="
            padding:12px 30px;
            background:#ff4081;
            color:white;
            border:none;
            border-radius:30px;
            font-size:16px;
            cursor:pointer;">
            Haa nanna ❤️
        </button>
    `;

    document.body.appendChild(popup);

    document.getElementById("finalBtn").addEventListener("click", function(){
        window.location.href = "surprises.html";
    });
}
