
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
/*
class Circle {
    constructor(x,y,dx,dy,r,color){
        this.x = x;
        this.y = y;
        this.dx = dx;
        this.dy = dy;
        this.r = r;
        this.color = color;

    }
    
    draw() {
        ctx.beginPath();
        ctx.strokeStyle = this.color;
        ctx.arc(this.x,this.y,this.r,0,2*Math.PI,false);
        ctx.stroke();
    }

}

const circle = new Circle(100,200,45,2,100,"white");
circle.draw();


class Circle {
    constructor(x,y,dx,dy,r,color){
        this.x = x;
        this.y =y;
        this.dy = dy;
        this.dx = dx;
        this.r = r;
        this.color = color;
    }

    draw() {
        ctx.beginPath();
        ctx.fillStyle = this.color;
        ctx.lineWidth = 40;
        ctx.strokeStyle ="blue"
        ctx.shadowBlur = 40;
        ctx.shadowColor ="yellow";
        ctx.arc(this.x,this.y,this.r,0,Math.PI*2);
        ctx.stroke();
        ctx.fill();

    }
}

const circle = new Circle(100,200,45,2,100,"white");
circle.draw();
*/




class Semicircle {
    constructor(x ,y ,dx ,dy ,r ,color ){
        this.x = x;
        this.y = y;
        this.dx = dx;
        this.dy = dy;
        this.r = r;
        this.color = color;
    }

    draw(){
        ctx.beginPath();
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 2;
        ctx.shadowColor ="yellow";
        ctx.arc(this.x,this.y,this.r,Math.PI,0,true);
        ctx.fill();
    }

    update() {
    this.x += this.dx;
    this.y += this.dy;
    this.draw();
}

}

const semiCircLe = new Semicircle(200,200,0,0,110,"white");
//semiCircLe.draw();

const semICircle = new Semicircle(600,200,0,0,110,"white");
//semICircle.draw();  

const mouth = new Semicircle(400,400,0,0,110,"red");
//mouth.draw();

const chin = new Semicircle(400,600,0,0,100,"yellow");



class Circle {
    constructor(x, y, dx, dy, r, color) {
        this.x = x;
        this.y = y;
        this.dx = dx; // change in x per frame
        this.dy = dy; // change in y per frame
        this.r = r;
        this.color = color;
    }

    draw() {
        ctx.beginPath();
        ctx.fillStyle = this.color;
        ctx.strokeStyle = "blue";
        ctx.lineWidth = 3;
        ctx.shadowBlur = 20;
        ctx.shadowColor = "yellow";
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    }

    update() {
        // move circle
        this.x += this.dx;
        this.y += this.dy;

        // optional: bounce off canvas edges
        if (this.x + this.r > canvas.width || this.x - this.r < 0) {
            this.dx = -this.dx;
        }
        if (this.y + this.r > canvas.height || this.y - this.r < 0) {
            this.dy = -this.dy;
        }

        this.draw();
    }
}

const circle = new Circle(200, 200, 5, 2, 10, "white");

function animate() {
//    ctx.clearRect(0, 0, canvas.width, canvas.height); // clear previous frame
    semiCircLe.update();
    semICircle.update();
    mouth.update();
    chin.update();
    circle.update(); // move and redraw
    requestAnimationFrame(animate); // repeat
}

animate(); 

