// ==========================
// LOADER
// ==========================


window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        },500);


    },1000);


});




// ==========================
// MODE SOMBRE / CLAIR
// ==========================


const themeBtn = document.getElementById("theme-btn");


themeBtn.addEventListener("click",()=>{


    document.body.classList.toggle("dark-mode");


    if(document.body.classList.contains("dark-mode")){

        themeBtn.textContent="☀️";

        localStorage.setItem("theme","dark");


    }

    else{


        themeBtn.textContent="🌙";

        localStorage.setItem("theme","light");


    }


});





// Charger le thème sauvegardé


if(localStorage.getItem("theme")==="dark"){


    document.body.classList.add("dark-mode");

    themeBtn.textContent="☀️";


}







// ==========================
// CURSEUR PERSONNALISE
// ==========================


const cursor = document.querySelector(".cursor");


document.addEventListener("mousemove",(e)=>{


    cursor.style.left = e.clientX + "px";

    cursor.style.top = e.clientY + "px";


});





document.querySelectorAll("a,button")
.forEach(element=>{


element.addEventListener("mouseenter",()=>{


cursor.style.transform="scale(2)";


});



element.addEventListener("mouseleave",()=>{


cursor.style.transform="scale(1)";


});


});









// ==========================
// COMPTEURS ANIMES
// ==========================


const counters = document.querySelectorAll("[data-number]");


let started=false;



function startCounter(){


if(started) return;


const stats = document.querySelector(".stats");


const position = stats.getBoundingClientRect().top;


if(position < window.innerHeight - 100){


started=true;


counters.forEach(counter=>{


let target = Number(counter.dataset.number);


let count=0;


let speed = target / 100;



let interval=setInterval(()=>{


count += speed;


if(count >= target){


counter.textContent=target;


clearInterval(interval);


}

else{


counter.textContent=Math.floor(count);


}



},20);



});


}


}



window.addEventListener("scroll",startCounter);










// ==========================
// FILTRE PROJETS
// ==========================


const filterButtons =
document.querySelectorAll(".filters button");


const projects =
document.querySelectorAll(".project");



filterButtons.forEach(button=>{


button.addEventListener("click",()=>{


let filter = button.dataset.filter;



projects.forEach(project=>{


if(filter==="all" || project.classList.contains(filter)){


project.style.display="block";


}

else{


project.style.display="none";


}



});



});


});









// ==========================
// ANIMATION AU SCROLL
// ==========================



const elements =
document.querySelectorAll(
".skill-card,.project,.vision-card,.timeline-item,.tech-grid div"
);



const observer = new IntersectionObserver(entries=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";


}


});


},
{

threshold:0.15

});




elements.forEach(element=>{


element.style.opacity="0";

element.style.transform="translateY(50px)";

element.style.transition="0.7s";


observer.observe(element);


});








// ==========================
// PROTECTION FORMULAIRE
// ==========================


const form=document.querySelector("form");


form.addEventListener("submit",(e)=>{


e.preventDefault();



alert(
"Merci pour votre message ! Je vous répondrai rapidement."
);



form.reset();



});