const darkBtn =
document.getElementById("darkMode");

darkBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
darkBtn.classList.replace("fa-moon","fa-sun");
}
else{
darkBtn.classList.replace("fa-sun","fa-moon");
}

});

const menuBtn =
document.getElementById("menuBtn");

const menu =
document.getElementById("menu");

menuBtn.addEventListener("click",()=>{

menu.classList.toggle("active");

});

const searchBox =
document.getElementById("searchBox");

searchBox.addEventListener("keyup",()=>{

let filter =
searchBox.value.toLowerCase();

let cards =
document.querySelectorAll(".card");

cards.forEach(card=>{

let text =
card.innerText.toLowerCase();

if(text.includes(filter)){
card.style.display="block";
}
else{
card.style.display="none";
}

});

});