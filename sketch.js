"use strict"
//Set current screen to home and create list of possible screens
let currentScreen = "Home";
let menuItems = ["Home", "Forces", "Kinematics", "Energy"];

//Simulation GUIs and parameters as well as the container for buttons
let forcesGUI, obj, kinematicsGUI, kinematicsParams, energyGUI, energyParams;
let container;

//General constant of gravity and pixels per meter for kinematics and energy sim
const gravity = 9.8;
const PIXELS_PER_METER = 18

//Forces Simulation Variables and Constants
const staticCoefficientOfFriction = 0.5
const kineticCoefficientOfFriction = 0.3

let z = -1 //Whether simulation is playing or paused
let forcesSim 
let personPushingImg, standingPersonImg

//Kinematics Simuation Variables
let launchButton;

let simulation;

let itemsArray = []

let bg, pumpkinImg, bowlingBallImg, pianoImg, cannonImg, golfBallImg, cannonBallImg, yogaBallImg;

let pumpkin, bowlingBall, piano, golfBall, cannonBall, yogaBall;

//Energy Simulation Variables
let cart, cartImg;

const slopeEndX = 600 //End of sloped section of roller coaster track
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
  pumpkinImg.resize(30, 30)

  bowlingBallImg = await loadImage("Assets/Bowling Ball.png")
  bowlingBallImg.resize(25, 25)

  pianoImg = await loadImage("Assets/Piano.png")
  pianoImg.resize(70, 70)

  golfBallImg = await loadImage("Assets/Golf Ball.png")
  golfBallImg.resize(10, 10)

  cannonBallImg = await loadImage("Assets/Cannon Ball.png")
  cannonBallImg.resize(25, 25)

  yogaBallImg = await loadImage("Assets/Yoga Ball.png")
  yogaBallImg.resize(40, 40)
  
  cartImg = await loadImage("Assets/Cart.png")
  cartImg.resize(150, 77.6)
  
  //Create launch items
  pumpkin = new Item("Pumpkin", 6, 30, 30, 0, height - 30, pumpkinImg)
  bowlingBall = new Item("Bowling Ball", 5, 25, 25, 0, height - 30, bowlingBallImg)
  piano = new Item("Piano", 270, 70, 70, 0, height - 30, pianoImg)
  golfBall = new Item("Golf Ball", 0.1, 10, 10, 0, height - 30, golfBallImg)
  cannonBall = new Item("Cannon Ball", 20, 25, 25, 0, height - 30, cannonBallImg)
  yogaBall = new Item("Yoga Ball", 1, 40, 40, 0, height - 30, yogaBallImg)
  
  itemsArray.push(pumpkin, bowlingBall, piano, golfBall, cannonBall, yogaBall)
  
  //Build the GUIs for each simulation
  setupForcesGUI()
  setupKinematicsGUI()
  setupEnergyGUI()

  //Initialize forces and kinematics simulations
  forcesSim = new ForcesSimulation()
  simulation = new KinematicsSimulation()
  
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

  //Call appropriate function depending on screen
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
    let x = 90 + i * 250;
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
  textFont("Helvetica");

  //Header
  textAlign(CENTER, TOP);
  textSize(36);
  text("Welcome to PhysEd!", width / 2, 80);

  textSize(18);
  text(
    "Learn all about the fundamentals of physics through interactive simulations\ndesigned to make learning more engaging instead of boring old lectures!",
    width / 2,
    130
  );

  //Columned simulation descriptions
  let colWidth = width / 3; //even columns
  let padding = 40;         //padding on left and right
  let boxWidth = colWidth - (padding * 2); //text space within column
  
  let titleY = 250
  let descY = 295

  // Column 1: Forces
  textAlign(LEFT, TOP);
  textSize(24);
  text("Forces", padding, titleY)

  textSize(16)
  textLeading(24) //Add spacing between lines of text
  text(
    "Explore forces and acceleration by pushing a box up a hill. Adjust the box's mass, applied force, and incline angle to see how gravity and friction work together to speed it up or slow it down.",
    padding,
    descY,
    boxWidth,
    250
  )

  // Column 2: Kinematics
  textSize(24)
  text("Kinematics", colWidth + padding, titleY)

  textSize(16)
  text(
    "Dive into the physics of motion without worrying about the forces behind it. Experiment with initial velocity, acceleration, and launch angles to predict trajectories and watch position-time graphs come to life. Use a simplified version of air resistance to discover how it affects objects' trajectory.",
    colWidth + padding,
    descY,
    boxWidth,
    250
  )

  // Column 3: Energy
  textSize(24)
  text("Energy", (colWidth * 2) + padding, titleY)

  textSize(16)
  text(
    "Discover the Law of Conservation of Energy in action. Track how gravitational potential and kinetic energy transform as a roller coaster goes down a drop and different angles and speeds.",
    (colWidth * 2) + padding,
    descY,
    boxWidth,
    250
  )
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

  //Display velocity if selected
  if (kinematicsParams.displayVelocity) {
    simulation.displayVelocity()
  }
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
  
  // Outer track casing =
  strokeCap(ROUND);
  stroke(20);
  strokeWeight(40);
  line(0, startY, slopeEndX, groundY);
  line(slopeEndX, groundY, width, groundY);

  //Inner track rail 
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
    let x = 90 + i * 250;
    let y = 15;

    if (mouseX >= x && mouseX <= x + 180 &&
        mouseY >= y && mouseY <= y + 40) {

      currentScreen = menuItems[i];

      //Display appropriate GUI and button according to screen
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