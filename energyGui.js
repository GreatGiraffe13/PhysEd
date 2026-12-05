"use strict"
//Set up the GUI for the energy simulation
function setupEnergyGUI() {
  energyGUI = new lil.GUI()
  energyParams = {
	initialHeight: 15, 
    initialVelocity: 5,
    showEnergy: true,
    showSpeed: true,
    togglePlay: function() {
      cart.isPlaying = !cart.isPlaying
      updateEnergyGUI()
    },
    resetSim: function() {
    cart.isPlaying = false
    cart.reset()
      updateEnergyGUI
    },
    Demo1: function() {
      energyParams.initialHeight = 20
      energyParams.initialVelocity = 8
      energyParams.showEnergy = true
      energyParams.showSpeed = true
      energyParams.resetSim()
      updateEnergyGUI()
    },
    Demo2: function() {
      energyParams.initialHeight = 5
      energyParams.initialVelocity = 8
      energyParams.showEnergy = true
      energyParams.showSpeed = true
      energyParams.resetSim()
      updateEnergyGUI()
    },
    Demo3: function() {
      energyParams.initialHeight = 20
      energyParams.initialVelocity = 4
      energyParams.showEnergy = true
      energyParams.showSpeed = true
      energyParams.resetSim()
      updateEnergyGUI()
    },
    Demo4: function() {
      energyParams.initialHeight = 5
      energyParams.initialVelocity = 4
      energyParams.showEnergy = true
      energyParams.showSpeed = true
      energyParams.resetSim()
      updateEnergyGUI()
    },
}
  energyGUI.add(energyParams, "initialHeight", 5, 20, 1).name("Starting Height (m)").onChange(() => cart.reset())
    energyGUI.add(energyParams, "initialVelocity", 1, 10, 0.5).name("Initial Velocity (m/s)").onChange(() => cart.reset())
    energyGUI.add(energyParams, "showEnergy").name("Show Energy")
    energyGUI.add(energyParams, "showSpeed").name("Show Speed")
    energyGUI.add(energyParams, "togglePlay").name("Play / Pause")
    energyGUI.add(energyParams, "resetSim").name("Reset")
    energyGUI.add(energyParams, "Demo1").name("Demo 1 - Initial Height = 20, Initial Speed = 8")
    energyGUI.add(energyParams, "Demo2").name("Demo 2 - Initial Height = 5, Initial Speed = 8")
    energyGUI.add(energyParams, "Demo3").name("Demo 3 - Initial Height = 20, Initial Speed = 4")
    energyGUI.add(energyParams, "Demo4").name("Demo 4 - Initial Height = 5, Initial Speed = 4")
}

//Update the GUI so users can see what the settings of the demo are
function updateEnergyGUI() {
  for (let controller of energyGUI.controllersRecursive()) {
        controller.updateDisplay()
      }
}