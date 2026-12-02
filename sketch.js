"use strict"
let currentScreen = "Home";
let menuItems = ["Home", "Forces", "Kinematics"];

let forcesGUI, obj, kinematicsGUI, kinematicsParams;

let personPushingImg, standingPersonImg;

let container;

//Forces Simulation Variables and Constants
const staticCoefficientOfFriction = 0.5
const kineticCoefficientOfFriction = 0.3

let x = 130
let z = -1
let force = 100

let forcesVelocity, forcesAcceleration;

//Kinematics Simuation Variables
const PIXELS_PER_METER = 18
const gravity = 9.8;

let launchButton;

let simulation;

let itemsArray = []

let bg, pumpkinImg, bowlingBallImg, pianoImg, cannonImg;

let pumpkin, bowlingBall, piano;



async function setup() {
  let canvas = createCanvas(1200, 600);

  angleMode(DEGREES)
  textAlign(CENTER, CENTER)
  
  // Container for the canvas and HTML controls
  container = createDiv();
  container.style("display", "flex");
  container.style("flex-wrap", "flex");
  container.style("width", "500px");

  canvas.parent(container)

  //Load and resize images
  bg = await loadImage("Assets/Launch Background.png")
  bg.resize(width, height)
  
  personPushingImg = await loadImage("Assets/Person Pushing.png")
  standingPersonImg = await loadImage("Assets/Standing Person.png")

  personPushingImg.resize(150, 120)
  standingPersonImg.resize(225, 225)

  cannonImg = await loadImage("Assets/Cannon.png")
  cannonImg.resize(150, 150)
  
  pumpkinImg = await loadImage("Assets/pumpkin.png")
  pumpkinImg.resize(20, 20)

  bowlingBallImg = await loadImage("Assets/Bowling Ball.png")
  bowlingBallImg.resize(15, 15)

  pianoImg = await loadImage("Assets/Piano.png")
  pianoImg.resize(60, 60)

  //Create launch items
  pumpkin = new Item("Pumpkin", 6, 20, 20, 0, height - 30, pumpkinImg)
  bowlingBall = new Item("Bowling Ball", 5, 15, 15, 0, height - 30, bowlingBallImg)
  piano = new Item("Piano", 270, 60, 60, 0, height - 30, pianoImg)

  itemsArray.push(pumpkin, bowlingBall, piano)
  
  //Build the forces and kinematics GUI
  setupForcesGUI();
  setupKinematicsGUI()

  //Launch Button (hidden at beginning)
  launchButton = createButton("Launch")
  launchButton.style("background-color", "red")
  launchButton.parent(container)
  launchButton.position(10, 100)
  launchButton.size(100, 50)
  launchButton.mousePressed(() => simulation.launch())

  launchButton.hide()

  //Hide both GUI's at the start since we're on the home screen
  forcesGUI.hide()
  kinematicsGUI.hide()

  //Set forces variables
  forcesVelocity = createVector(0, 0)
  forcesAcceleration = createVector(0, 0)
  
  
}

function setupForcesGUI() {
  forcesGUI = new lil.GUI({title:"Forces simulation"});
  obj = {
    showForces: false,
  	mass: 50,
    pushForce:100,
  	pushBox: function() { 
        z *= -1//We multiplied it by -1 because it can also  be used as an off switch now because if you hit the button again it will go back to the original value 
      }
  }
  forcesGUI.add( obj, 'showForces' ).name("Show forces");
  forcesGUI.add( obj, 'mass', 50, 300, 5 ).name("Mass (Kg)");
  forcesGUI.add( obj, 'pushForce', 100, 500, 5 ).name("Push force (N)");
  forcesGUI.add( obj, 'pushBox' ).name("Start and pause simulation");
}

function setupKinematicsGUI() {
  kinematicsGUI = new lil.GUI()

  //Starting values
  kinematicsParams = {
    initialVelocity: 25,
    launchAngle: 45,
    airResistance: false,
    selection: "Pumpkin"
  } 

  let conditionsFolder = kinematicsGUI.addFolder("Conditions")
  conditionsFolder.add(kinematicsParams, "initialVelocity", 10, 25, 0.5).name("Initial Velocity")
  conditionsFolder.add(kinematicsParams, "launchAngle", 5, 85, 5).name("Launch Angle (degrees)")
  conditionsFolder.add(kinematicsParams, "airResistance").name("Air Resistance")

  let itemsFolder = kinematicsGUI.addFolder("Select Item")
  itemsFolder.add(kinematicsParams, "selection", itemsArray.map(item => item.name)).name("Items")

  simulation = new KinematicsSimulation();
}

function draw() {
  background(240)
  
  if (currentScreen === "Home") {
    drawHome();
  } else if (currentScreen === "Forces") {
    drawForces();
  } else if (currentScreen === "Kinematics") {
    drawKinematics();
  }
  drawNavigation();
}

function drawNavigation() {
  //Draw navigation bar at top
  fill(120, 81, 169)
  noStroke()
  rect(0, 0, width, 70)

  for (let i = 0; i < menuItems.length; i++) {
    let x = 90 + i * 220;
    let y = 15;

    if (currentScreen === menuItems[i]) {
      fill(255, 182, 193);
    } else {
      fill(220, 220, 220);
    }

    rect(x, y, 180, 40, 8);

    fill(255);
    textSize(18);
    text(menuItems[i], x + 90, y + 20);
  }
}

function drawHome() {
  fill(30);
  textSize(32);
  text("Welcome to PhysEd!", 400, 200);

  textSize(18);
  text("Learn all about the fundamentals of physics through interactive simulations \n designed to make learning more engaging instead of boring old lectures!!!", 400, 260);
}

function drawForces() {
  background(0, 190, 220)

  imageMode(CORNER)

  //Draw box
  noStroke();
  fill(170, 91, 1);
  rect(0, 500, width, 100);
  fill(192, 192, 192);
  rect(x, 400, 100, 100);
  fill(0)
  stroke(0)
  
  //Check how much time has passed 
  let dt = deltaTime/1000

  //Set a ratio of pixels to meters
  let pixelsPerMeter = 20
  
  if (z === 1){//This is the on/off switch for simulation the number here does not really matter
    //Calculate acceleration and update velocity and position
    forcesAcceleration.x = calculateAcceleration(obj.pushForce, obj.mass, forcesVelocity.x)

    forcesVelocity.x += forcesAcceleration.x * dt
    
    x += forcesVelocity.x * pixelsPerMeter * dt
    
    image(personPushingImg, x - 150, 390)//all the x values are binded to x so we only have to change one value when the box gets pushed

    if (obj.showForces){
    textAlign(LEFT)
    noStroke()
    text(obj.mass + "kg", x + 30, 450)//shows the mass on the box
    text("Fa: " + obj.pushForce + "N", x + 100, 425)//shows the force pushing on the box
    text("Ff: "+ nf(calculateFriction(obj.mass, forcesVelocity.x), 0, 2) + "N", x, 475)
    
    stroke(0)
    strokeWeight(2)

    //Applied Force and Friction Force Arrows
    line(x + 110, 450, x + 160, 450)
    triangle(x + 160, 440, x + 160, 460, x + 180, 450)

    line(x - 10, 475, x - 45, 475)
    triangle(x - 45, 465, x - 45, 485, x - 65, 475)
}
  }
  else {
    //Reset velocity when simulation is paused
    forcesVelocity.x = 0
    forcesAcceleration.x = 0
     image(standingPersonImg, x - 155, 300) 
   } 
  

  
  if (x > width) {
    x = 0
  }
}

function drawKinematics() {
  imageMode(CENTER)
  //background
  image(bg, width/2, height/2, width, height)

  //Display cannon and launch history
  simulation.displayCannon()
  simulation.displayLaunchHistory()
  
  //update and display current item
  if (simulation.currentItem) {
    simulation.update()
  }
  
}

function mousePressed() {
  //Check if the user clicked on a button to switch screens
  for (let i = 0; i < menuItems.length; i++) {
    let x = 90 + i * 220;
    let y = 15;

    if (mouseX >= x && mouseX <= x + 180 &&
        mouseY >= y && mouseY <= y + 40) {

      currentScreen = menuItems[i];

      if (currentScreen === "Forces") {
        forcesGUI.show();
        kinematicsGUI.hide()
        launchButton.hide()
      } else if (currentScreen === "Kinematics") {
        forcesGUI.hide();
        kinematicsGUI.show()
        launchButton.show()
      } else {
        forcesGUI.hide()
        kinematicsGUI.hide()
        launchButton.hide()
      }
    }
  }
}