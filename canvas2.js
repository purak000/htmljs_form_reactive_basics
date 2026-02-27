/** @type {HTMLCanvasElement} */
const canvas = document.getElementById("canvas");

/** @type {CanvasRenderingContext2D} */
const ctx = canvas.getContext("2d");


canvas.width = window.innerWidth;
canvas.height = window.innerHeight;



// creat a cicle

ctx.beginPath();
ctx.arc(200,200,40,0,Math.PI*2);
ctx.shadowColor = "white";
ctx.shadowBlur = 40;
ctx.fillStyle ="yellow";
ctx.fill();
ctx.closePath();

// creat a reactangle

ctx.beginPath();
ctx.fillRect(100,200,80,40);
ctx.shadowColor = "white";
ctx.fillStyle ="yellow";
ctx.shadowBlur =50;
ctx.closePath();

ctx.beginPath();
ctx.arc(200,300,20,0,Math.PI*2);
ctx.shadowColor="yellow";
ctx.shadowBlur=30;
ctx.fillStyle="white";
ctx.fill();
ctx.closePath();
