"use strict"
let x =130
let z =-1
let push=true
let standing;
let pushing;
let force = 100
async function setup() {
  createCanvas(800, 600);
  standing = await loadImage(`istockphoto-2022468311-612x612-removebg-preview.png`);
  standing.resize(230,0)
  pushing = await loadImage(`illustration-and-icon-stick-figure-pushing-free-vector-removebg-preview (1) (3).png`);
    pushing.resize(150,0)
}
function draw() {
  background(0, 190, 220);
  if (z===1){//This is the on/off switch for simulation the number here does not really matter
  x=x+1
  image(pushing,x-150,390)//all the x values are binded to x so that i dont have to move each piece iduvidually wen the box gets pushed
  }
   else{
     image(standing,x-160,300) 
   } 
  noStroke();
  fill(170, 91, 1);
  rect(0, 500, 800, 100);
  fill(192, 192, 192);
  rect(x, 400, 100, 100);
  fill(0)
  stroke(0)
  if (obj.showForces){
      noStroke()
      text(obj.mass+"kg",x+30,450)//shows the mass on the box
      text(obj.pushForce+"N",x+120,445)//shows the force pushing on the box
    stroke(0)
    strokeWeight(2)
      line(x+110,450,x+160,450)
      triangle(x+160,440,x+160,460,x+180,450)
  }
if (obj.showAcceleration){
  fill(255,255,255)
  rect(0,550,200,600)
  strokeWeight(2)
}
  if(x>670){
    x=x-540
  }
}