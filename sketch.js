"use strict"
const PIXELS_PER_METER = 10
const gravity = 9.8;

let simulation;

let itemsArray = []

let pumpkinImg;
let bowlingBallImg;

let pumpkin;
let bowlingBall;

const gui = new lil.GUI()

//Starting values
const params = {
  initialVelocity: 15,
  launchAngle: 40,
  airResistance: false,
  item: pumpkin
}

async function setup() {
  createCanvas(800, 600);
  
  //Load in the images
  pumpkinImg = await loadImage("Assets/pumpkin.png")
  pumpkinImg.resize(60, 60)

  bowlingBallImg = await loadImage("Assets/Bowling Ball.png")
  pumpkinImg.resize(50, 50)

  //Add in the possible launch items
  pumpkin = new Item("Pumpkin", 6, 60, 60, 0, height - 30, pumpkinImg)
  bowlingBall = new Item("Bowling Ball", 5, 50, 50, 0, height - 30, bowlingBallImg)
  
  itemsArray.push(pumpkin, bowlingBall)

  let conditionsFolder = gui.addFolder("Conditions")
  conditionsFolder.add(params, "initialVelocity", 0, 20, 0.5).name("Initial Velocity")
  conditionsFolder.add(params, "launchAngle", 0, 90, 5).name("Launch Angle (degrees)")
  conditionsFolder.add(params, "airResistance").name("Air Resistance")

  let itemsFolder = gui.addFolder("Select Item")
  itemsFolder.add(params, "item", itemsArray.map(item => item.name)).name("Items")

  simulation = new KinematicsSimulation(params.initialVelocity, params.launchAngle);
}

function draw() {
  frameRate(30)
  background(220)

  //Draw the ground
  noStroke()
  fill(0, 255, 0)
  rect(0, height - 30, width, 30)

  //Update and display the item
  if (simulation.currentItem !== null) {
    simulation.update()
  }
  
}

//Quick spacebar test
function keyPressed() {
  if (key === ' ') {
    simulation.selectedItem = pumpkin
    simulation.launch()
  }

  if (key === 'Enter') {
    simulation.selectedItem = bowlingBall
    simulation.launch()
  }
}