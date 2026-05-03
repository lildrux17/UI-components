const accordion = document.querySelector(".container");


console.log(accordion);

accordion.addEventListener("click",(e)=>{

    const clickedTitle = e.target.closest(".title");
    if(!clickedTitle) return;

    const body=clickedTitle.nextElementSibling;
    body.classList.toggle("active");
    console.log(body.getAttribute("title"));


});

    


