"use strict"
let currentScreen = "Home";
let menuItems = ["Home", "Forces", "Kinematics", "Energy"];

let forcesGUI, obj, kinematicsGUI, kinematicsParams, energyGUI, energyParams;
let container;

//General constant of gravity and pixels per meter for kinematics and energy sim
const gravity = 9.8;
const PIXELS_PER_METER = 18

//Forces Simulation Variables and Constants
const staticCoefficientOfFriction = 0.5
const kineticCoefficientOfFriction = 0.3

let z = -1
let forcesSim;
let personPushingImg, standingPersonImg;

//Kinematics Simuation Variables
let launchButton;

let simulation;

let itemsArray = []

let bg, pumpkinImg, bowlingBallImg, pianoImg, cannonImg;

let pumpkin, bowlingBall, piano;

//Energy Simulation Variables
let cart, cartImg;

const slopeEndX = 600
const groundY = 550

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

  cartImg = await loadImage("Assets/Cart.png")
  cartImg.resize(200, 103.5)
  
  //Create launch items
  pumpkin = new Item("Pumpkin", 6, 20, 20, 0, height - 30, pumpkinImg)
  bowlingBall = new Item("Bowling Ball", 5, 15, 15, 0, height - 30, bowlingBallImg)
  piano = new Item("Piano", 270, 60, 60, 0, height - 30, pianoImg)

  itemsArray.push(pumpkin, bowlingBall, piano)
  
  //Build the GUIs for each simulation
  setupForcesGUI()
  setupKinematicsGUI()
  setupEnergyGUI()

  //Initialize forces simulation
  forcesSim = new ForcesSimulation()
  
  //Create the roller coaster cart
  cart = new Cart()

  //Launch Button (hidden at beginning)
  launchButton = createButton("Launch")
  launchButton.style("background-color", "red")
  launchButton.parent(container)
  launchButton.position(10, 100)
  launchButton.size(100, 50)
  launchButton.mousePressed(() => simulation.launch())

  launchButton.hide()

  //Hide GUIs at the start since we're on the home screen
  forcesGUI.hide()
  kinematicsGUI.hide()
  energyGUI.hide()
}



function draw() {
  background(240)
  
  if (currentScreen === "Home") {
    drawHome();
  } else if (currentScreen === "Forces") {
    drawForces();
  } else if (currentScreen === "Kinematics") {
    drawKinematics();
  } else if (currentScreen === "Energy") {
    drawEnergy();
  }
  drawNavigation();
}

function drawNavigation() {
  //Draw navigation bar at top
  fill(120, 81, 169)
  noStroke()
  rect(0, 0, width, 70)
  textAlign(CENTER, CENTER)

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
  
  forcesSim.update()
  forcesSim.display()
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

function drawEnergy() {
  background(0,255,255);

  //Ground
  noStroke()
  fill(0, 200, 80)
  rect(0, groundY, width, height - groundY)
  
  let startY = groundY - energyParams.initialHeight * PIXELS_PER_METER
  
  // 1. Outer track casing =
  strokeCap(ROUND);
  stroke(20);
  strokeWeight(40);
  line(0, startY, slopeEndX, groundY);
  line(slopeEndX, groundY, width, groundY);

  // 2. Inner track rail 
  stroke(120);
  strokeWeight(10);
  line(0, startY, slopeEndX, groundY);
  line(slopeEndX, groundY, width, groundY);

  cart.update()
  cart.display()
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
        forcesGUI.show()
        kinematicsGUI.hide()
        energyGUI.hide()
        launchButton.hide()
      } else if (currentScreen === "Kinematics") {
        forcesGUI.hide()
        kinematicsGUI.show()
        energyGUI.hide()
        launchButton.show()
      } else if (currentScreen === "Energy") {
        forcesGUI.hide()
        kinematicsGUI.hide()
        energyGUI.show()
        launchButton.hide()
      } else {
        forcesGUI.hide()
        kinematicsGUI.hide()
        energyGUI.hide()
        launchButton.hide()
      }
    }
  }
}