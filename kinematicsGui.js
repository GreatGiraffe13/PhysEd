"use strict"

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