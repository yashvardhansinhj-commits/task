// NAVBAR EFFECT

window.addEventListener("scroll",()=>{

  const navbar=document.querySelector(".navbar");

  if(window.scrollY > 40){

    navbar.style.background="rgba(0,0,0,0.92)";

  }else{

    navbar.style.background="rgba(0,0,0,0.15)";
  }

});



// CARD ANIMATION

const cards=document.querySelectorAll(".card");

const observer=new IntersectionObserver((entries)=>{

  entries.forEach((entry)=>{

    if(entry.isIntersecting){

      entry.target.style.opacity="1";

      entry.target.style.transform="translateY(0)";
    }

  });

});

cards.forEach((card)=>{

  card.style.opacity="0";

  card.style.transform="translateY(60px)";

  card.style.transition="1s";

  observer.observe(card);

});