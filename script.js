
const menuBtn=document.querySelector("#menuBtn");
const menu=document.querySelector("#menu");
const menuLinks=document.querySelectorAll("#menu a");

menuBtn.addEventListener("click",()=>{
    const isOpen=menu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded",isOpen);
});

menuLinks.forEach((link)=>{
    link.addEventListener("click",()=>{
        menu.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", false);
    });
});
