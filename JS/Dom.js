
// let h1= document.querySelector('h1');//what it does is select the first h1 element in the document
// let h2=document.querySelector('#r');//this selects the element with id r
// let h3=document.querySelector('.j');//this selects the element with class j
// console.log(h1);//this will log the h1 element to the console
// console.log(h2);// this will log the element with id r to the console
// console.log(h3);// this will log the element with class j to the console
// // console.dir(h);// this will log the h1 element as a DOM object to the console, showing its properties and methods

// let allH1s=document.querySelectorAll('h1');//this selects all h1 elements in the document

// console.log(allH1s);//this will log a NodeList of all h1 elements to the console


// Changing innnerHtml of a div

// let div=document.querySelector("div");
// console.log(div.innerText);//prints the texts present inside the div
// console.log(div.textContent);//Prints the texts along with spaces  and everything which ain't wisible inside the beowser
// console.log(div.innerHTML);//Prints the innerHtml which means tags present inside the div 

// let div=document.querySelector("div");
// console.log(div.innerHTML)
// setTimeout(()=>{
//     div.innerHTML='<h1 id="head">Hi Somi</h1>'
//     console.log(div.innerHTML)

// },3000)



//Accessing Attributes 

// const ToggleTheme=()=>{
//     let div=document.querySelector('div');
//     let btn=document.querySelector('.btn');

//     if(div.getAttribute("class")=="light"){
    //         div.setAttribute("class","dark");
    //         btn.innerText="Light";
    //         btn.style.backgroundColor="white";
    //         btn.style.color="black";
    //     }
    //     else{
        //         div.setAttribute("class","light")
        //         btn.innerText="Dark";
        //         btn.style.backgroundColor="black";
        //         btn.style.color="white";
        
        //     }
        // }
        
        
        
// // Class List
// let div=document.querySelector('div');
// console.log(div.classList); //Gives a list of all the things present inside class attribate of div and also shows methods present inside classlist
// div.classList.add('dark') // adds dark to the class of the div
// console.log(div.classList.contains('dark'))//checks if there is a dark inside the class of the div and returns a boolean value
// div.classList.toggle('dark')
// div.classList.toggle('dark')

// const ToggleTheme=()=>{
//     let div=document.querySelector('div');
//     let btn=document.querySelector('.btn');
//     div.classList.toggle('dark')
//     div.classList.toggle('light')
//     if(div.classList.contains('dark')){
//         btn.innerText="light";
//     }
//     else{
//         btn.innerText="Dark";
//     }
// }


// how to creae and  append a html elemnt inside a div 
// let div=document.querySelector("div");
// let newh1=document.createElement('h1');
// // console.log(newh1)
// newh1.textContent="Hello Rajesh";
// console.log(newh1)
// setTimeout(()=>{
    //     // div.appendChild(newh1)//adds  a new child at the last as html element
    //     // div.appendChild("Hello Somi")//It will not append any string as it only takes Node which is an Html elemnt as a argument
    
    //     div.append("Hello SOmi")//It can take both string and Html elemnt as a argument
    //     div.append(newh1) 
    
    // },3000)
    
// // Removing a Child
    
//     let div=document.querySelector("div");
//     let h1=document.querySelector("h1");
//     let mahesh=h1.nextElementSibling;
// setTimeout(()=>{
//     div.removeChild(mahesh);
// },3000)
