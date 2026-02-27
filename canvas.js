const canvas = document.getElementById("canvas");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const context = canvas.getContext("2d");

/*
// create Rectangle
context.fillStyle ="white";
context.fillRect(100, 200,50, 50);
//context.shadowBlur = 40;
context.shadowColor ="white";
context.shadowBlur = 40;
context.fillStyle ="yellow";
context.fillRect(200, 200,50, 50);
context.fillRect(300, 200,50, 50);

context.beginPath();
context.arc(100,100,40,0,Math.PI*2);
context.fillStyle="white";
context.fill();
context.closePath();
*/
alert(" you!");
prompt("hello its time to study");
confirm("are you sure");

let  varib = "Bulshit!"
console.log(varib);
console.log("fuck!")
let valu;
valu ="muji"
console.log("valu says "+valu);
/*
context.beginPath();
context.arc(200,100,40,0,Math.PI*2);
context.fillStyle ="yellow";
context.fill();
C=context.closePath();

context.beginPath();
context.fillRect(100,300,30,20);
context.fillStyle="white";
context.shadowBlur=40;
context.shadowBlur="yellow";

// Create Line
context.beginPath();
context.strokeStyle = "white";
context.moveTo(100,100);
context.lineTo(100,200);
context.lineTo(200,200);
context.lineTo(200,100);
context.lineTo(100,100);
context.stroke();

context.strokeStyle = "yellow";
context.shadowBlur = 20;
context.shadowColor = "yellow";
context.beginPath();
context.moveTo(100, 500);
context.lineTo(200,700)
context.stroke();



// circle
context.beginPath();
context.strokeStyle = "white";
context.lineWidth = 5;
context.fillStyle = "yellow";

// Changed the 3rd parameter from 0 to 40 (radius)
context.arc(100, 50, 40, 0, 2 * Math.PI, false);

context.fill();
context.stroke();


//class

class Circle {
    constructor (x,y,r,color) {
        this.x = x;
        this.y = y;
        this.r = r;
        this.color = color;

    }

    draw() {
        context.beginPath();
        context.strokeStyle = this.color;
        context.arc(this.x,this.y,this.r,0.,2*Math.PI,false);
        context.stroke();
    }

}

const color = ["yellow", "white", "blue", "red"];
Math.floor(Math.random()*color.length)

for(let i = 0; i < 100; i++){
    const randomColor =color[Math.floor(Math.random()*color.length)];

    const randomX = Math.random() *100
    const randomRadius = randomX;
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const circle1 = new Circle(x,y,randomRadius,randomColor);
    circle1.draw();
}
    */