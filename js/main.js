const canvas=document.getElementById("game");
const ctx=canvas.getContext("2d");

let bird,pipes,score,gameOver;

function init(){
bird={x:80,y:250,v:0};
pipes=[];
score=0;
gameOver=false;
document.getElementById("score").innerText=score;
}

function addPipe(){
let gap=150;
let topH=Math.random()*250+50;
pipes.push({x:canvas.width,top:topH,bottom:topH+gap,passed:false});
}

function flap(){
if(!gameOver) bird.v=-5.5;
}

document.addEventListener("keydown",e=>{
if(e.code==="Space") flap();
});
canvas.addEventListener("touchstart",flap);
canvas.addEventListener("click",flap);

setInterval(()=>{
if(!gameOver) addPipe();
},1800);

function update(){
if(gameOver) return;


bird.v+=0.25;
bird.y+=bird.v;

if(bird.y<0 || bird.y>canvas.height){
gameOver=true;
document.getElementById("againBtn").style.display="inline-block";
}
for(let p of pipes){
p.x-=2;

if(!p.passed && p.x+60<bird.x){
p.passed=true;
score++;
document.getElementById("score").innerText=score;
}

if(
bird.x+15>p.x &&
bird.x-15<p.x+60 &&
(bird.y-15<p.top || bird.y+15>p.bottom)
){
gameOver=true;
document.getElementById("againBtn").style.display="inline-block";
}
}

pipes=pipes.filter(p=>p.x>-80);
}

function draw(){
ctx.clearRect(0,0,canvas.width,canvas.height);

for(let p of pipes){
ctx.fillStyle="green";
ctx.fillRect(p.x,0,60,p.top);
ctx.fillRect(p.x,p.bottom,60,canvas.height-p.bottom);
}

ctx.fillStyle="yellow";
ctx.beginPath();
ctx.arc(bird.x,bird.y,15,0,Math.PI*2);
ctx.fill();

if(gameOver){
ctx.fillStyle="black";
ctx.font="40px Arial";
ctx.fillText("Game Over",70,300);
}
}

function loop(){
    if(!started) return;

    update();
    draw();
    requestAnimationFrame(loop);
}

function restart(){
init();
document.getElementById("againBtn").style.display="none";
}

let started = false;

document.getElementById("playBtn").onclick = () => {
    document.getElementById("startScreen").style.display = "none";
    started = true;
    init();
    loop();
};
function flap(){
if(!gameOver) bird.v=-4;
}

bird.v+=0.2;

p.x-=1.5;