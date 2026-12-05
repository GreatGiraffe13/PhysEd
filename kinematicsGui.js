"use strict"
//Set up GUI for kinematics simulation
function setupKinematicsGUI() {
  kinematicsGUI = new lil.GUI()

  //Starting values
  kinematicsParams = {
    initialVelocity: 20,
    launchAngle: 45,
    airResistance: false,
    displayVelocity: false,
    selection: "Pumpkin",

    Demo1: function() {
      kinematicsParams.initialVelocity = 20
      kinematicsParams.launchAngle = 60,
      kinematicsParams.airResistance = false
      kinematicsParams.selection = "Pumpkin"
      updateKinematicsGUI()
    },
    Demo2: function() {
      kinematicsParams.initialVelocity = 20
      kinematicsParams.launchAngle = 60,
      kinematicsParams.airResistance = false
      kinematicsParams.selection = "Piano"
      updateKinematicsGUI()
    },
    Demo3: function() {
      kinematicsParams.initialVelocity = 20
      kinematicsParams.launchAngle = 60,
      kinematicsParams.airResistance = true
      kinematicsParams.selection = "Golf Ball"
      updateKinematicsGUI()
    },
    Demo4: function() {
      kinematicsParams.initialVelocity = 20
      kinematicsParams.launchAngle = 60,
      kinematicsParams.airResistance = true
      kinematicsParams.selection = "Piano"
      updateKinematicsGUI()
    }
  } 

  let conditionsFolder = kinematicsGUI.addFolder("Conditions")
  conditionsFolder.add(kinematicsParams, "initialVelocity", 10, 23, 0.5).name("Initial Velocity")
  conditionsFolder.add(kinematicsParams, "launchAngle", 5, 85, 5).name("Launch Angle (degrees)")
  conditionsFolder.add(kinematicsParams, "airResistance").name("Air Resistance")
  conditionsFolder.add(kinematicsParams, "displayVelocity").name("Display Velocity")

  let itemsFolder = kinematicsGUI.addFolder("Select Item")
  itemsFolder.add(kinematicsParams, "selection", itemsArray.map(item => item.name)).name("Items")

  let demos = kinematicsGUI.addFolder("Demos")
  demos.add( kinematicsParams, 'Demo1').name("Pumpkin w/o Air Resistance")
  demos.add( kinematicsParams, 'Demo2').name("Piano w/o Air Resistance")
  demos.add( kinematicsParams, 'Demo3').name("Golf Ball w/ Air Resistance")
  demos.add( kinematicsParams, 'Demo4').name("Piano w/ Air Resistance")
}

//Update GUI so that users can see what the settings for the demos are
function updateKinematicsGUI() {
  for (let controller of kinematicsGUI.controllersRecursive()) {
        controller.updateDisplay()
      }
}