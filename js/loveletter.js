const message = `To My dear wife ❣️😘 
Maaaaa Mana journey akkada start ayyindo telidu kani nenu matram aa janmalo chesukunna adrustam maa nv nannu kalavadam and manam preminchukovadam💞 and nannu matram complete ga change chesav nenena ila undi ani anukunela chesav antha nee vallane maa neeku thanks cheppakudadu anduke love you maa 😘 and nijam cheppali ante nenu ila unnanu ante nee vallane maa 💓 nenu body ikkada unna pranam akkade undi maa ❤️‍🩹 nv happy ga navvutu unte chala baguntav maa appudu alane undali sarena 🥰 and ninnu matram nenu chala Baga chusukunta maa 😘 and mana intlo andari opinchi grand ga pelli jarigela chese responsibility naadi maa ❤️ nv matram happy ga navvutu unte chalu maa Inkem vaddu naku and finally 
"Happy Valentine's Day my dear Srimathigaru 😘🥰🥰"`;

let i = 0;
const speed = 50;
const textElement = document.getElementById("text");

function typeWriter(){
    if(i < message.length){
        textElement.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter,speed);
    }
}

typeWriter();

function goHome(){
    localStorage.clear();
    window.location.href = "../index.html";
}
