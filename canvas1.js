const canvas = document.getElementById("canvas");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const  ctx = canvas.getContext("2d");

//Create
class Circle{
    constructor(x,y,dx,dy,r) {
        this.x = x;
        this.y =y;
        this.r = r;
        this.dx = dx;
        this.dy = dy;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x,this.y,this.r,0,2*Math.PI,false);
        //ctx.fillStyle = "blue";
        ctx.fill();
    }

update() {
        // 1. Check Horizontal Walls (Left or Right)
        // We use 'this.r' so it bounces off the edge of the ball, not the center
        if (this.x + this.r >= canvas.width || this.x - this.r <= 0) {
            this.dx = -this.dx; // Reverse the X direction
        }
        
        // 2. Check Vertical Walls (Top or Bottom)
        if (this.y + this.r >= canvas.height || this.y - this.r <= 0) {
            this.dy = -this.dy; // Reverse the Y direction
        }

        // 3. Apply the movement
        this.x += 4*this.dx;
        this.y += 4*this.dy;
    }
}

let circle =[];
for(let i =0 ;i< 10 ;i++){

    const randomR = Math.random()*15+5;
    const randomX = Math.random()*(canvas.width-2*randomR)+randomR;
    const randomY = Math.random()*(canvas.height-2*randomR)+randomR;
    const randomDx =(Math.random()-0.5)*5;
    const randomDy =(Math.random()-0.5)*5;
    
    circle.push( new Circle(randomX,randomY,randomDx,randomDy,randomR));
}


//Animate

const Animate = () =>{
    requestAnimationFrame(Animate);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle ="white";

    circle.forEach(circle =>{
        circle.update();
        circle.draw();
    });
}

Animate();