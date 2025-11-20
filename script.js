let main=document.querySelector('main')
let btn=document.querySelector('button');


btn.addEventListener('click',function(){
let box=document.createElement('div');

let x=Math.random()*100;
let y=Math.random()*100;
let c1=Math.floor(Math.random()*256);
let c2=Math.floor(Math.random()*256);
let c3=Math.floor(Math.random()*256);
let r=Math.floor(Math.random()*360)

box.style.height="75px";
box.style.width="75px";
box.style.backgroundColor=`rgb(${c1},${c2},${c3})`;
box.style.top=y+"%";
box.style.left=x+"%";
box.style.position="absolute";
box.style.rotate=r+'deg';
main.appendChild(box);
})
