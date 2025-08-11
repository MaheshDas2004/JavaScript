
let btn=document.querySelector(".btn");
changeColor=()=>{
    let red=Math.ceil(Math.random()*255);
    let green=Math.ceil(Math.random()*255);
    let blue=Math.ceil(Math.random()*255);
    let alpha=Math.random();
    let div=document.querySelector('.inner');
    div.style.backgroundColor=`rgba(${red},${green},${blue}, ${alpha})`;
};
btn.addEventListener('click',changeColor);//eventlistener are used to listen for events on a specific element there are multiple types of events like click, mouseover, keypress etc.

