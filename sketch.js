"use strict"
let secondsPassed;


let x1 = 0;
let y1 = 600; //innitial hight (changeable)
let x2 = 800;
let y2 = 600;
let cartAngle;
let cartImage;
let cartX = -200;
let cartY;
let cartVelo = 0;
const gravity = 9.8  * 0.05 // actual real life gravity slowed down
let lastHeight = 600;

const gui = new lil.GUI()
let obj = {
	//myBoolean: true,
	height: 330,
	//myFunction: function() { alert( 'hi' ) }
}
gui.add(obj, 'height', 0, 330, 30)


let cart = new Cart()
//cart.x for example when you want to talk about the x of the cart, determined in the Cart class.

async function setup() {
  angleMode(DEGREES);
  createCanvas(800, 600);
  secondsPassed = (millis() / 100)

  cartImage = await loadImage("9844241.png")
}

function draw() {
  y1 = abs(obj.height - 600)   // the top of the screen is y = 0, but I want the slider to be in meters high, so I made y equal the absolute value of the height picked in meters minus 600

if (obj.height !== lastHeight) {
  cartX = -200;
  cartVelo = 0;
  lastHeight = obj.height;
}
  
let trackYAtCart = y1 + (cartX - x1) * ((y2 - y1) / (x2 - x1));
cartY = trackYAtCart;
  
  cartAngle = atan(obj.height/800); // finds angle of depression which will be used by cart to find its angle it should be facing.
  console.log(cartAngle)

  let accelX = gravity * sin(cartAngle) * cos(cartAngle);
  cartVelo += accelX;
  cartX += cartVelo;
  
  background(0,255,255);
  noStroke()
  rect(0,500,800,200)
  fill(0,255,0)
  stroke(1)
  strokeWeight(40)
  line(x1,y1,x2,y2)
  strokeWeight(10)
  stroke(100)
  line(x1,y1,x2,y2)
  


  push();   // makes sure I'm only rotating the picture
  translate(cartX + 100, cartY + 80);
  rotate(cartAngle);
  image(cartImage, -115, -210, 230, 210);
  pop();
}