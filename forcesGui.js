"use strict"
//Set up GUI for forces simulation
function setupForcesGUI() {
  forcesGUI = new lil.GUI({title:"Forces Simulation"});
  obj = {
    showForces: false,
    showAcceleration: false,
  	mass: 50,
    pushForce:100,
    angle: 0,
  	pushBox: function() {
        z *= -1 //Multiply by -1 so that it can toggle whether to play or pause
      updateForcesGUI()
      },
    reset: function() {
      forcesSim.reset()
      updateForcesGUI()
    },
    Demo1: function() {
      z = 1
      obj.mass = 90
      obj.pushForce= 470
      obj.angle = 0
      obj.showForces = true
      obj.showAcceleration = true
      updateForcesGUI()
      },
    Demo2: function() {
      z = 1
      obj.mass = 90
      obj.pushForce= 300
      obj.angle = 0
      obj.showForces = true
      obj.showAcceleration = true
      updateForcesGUI()  
      },
    Demo3: function() {
      z = 1
      obj.mass = 90
      obj.pushForce= 441
      obj.angle = 0
      obj.showForces = true
      obj.showAcceleration = true
      updateForcesGUI()
      },
    Demo4: function() {
      z = 1
      obj.mass = 70
      obj.pushForce= 198.79
      obj.angle = 15
      obj.showForces = true
      obj.showAcceleration = true
      updateForcesGUI()
      },
    Demo5: function() {
      z = 1
      obj.mass = 70
      obj.pushForce= 550
      obj.angle = 15
      obj.showForces = true
      obj.showAcceleration = true
      updateForcesGUI()
      }
  }
  forcesGUI.add( obj, 'pushBox').name("Start/Pause simulation")
  forcesGUI.add( obj, 'reset').name("Reset")
  forcesGUI.add( obj, 'mass', 50, 300, 5).name("Mass (Kg)")
  forcesGUI.add( obj, 'pushForce', 100, 500, 5).name("Push force (N)")
  forcesGUI.add( obj, 'angle', 0, 20, 1).name("Angle (Degrees)")
  forcesGUI.add( obj, 'showForces').name("Show forces")
  forcesGUI.add( obj, 'showAcceleration').name("Show acceleration")
  forcesGUI.add( obj, 'Demo1').name("Demo 1: Fa > Ffs")
  forcesGUI.add( obj, 'Demo2').name("Demo 2: Fa < Ffs")
  forcesGUI.add( obj, 'Demo3').name("Demo 3: Fa = Ffs")
  forcesGUI.add( obj, 'Demo4').name("Demo 4: Fa = Ffk (on angle)")
  forcesGUI.add( obj, 'Demo5').name("Demo 5: Fa > Ffs + Fgx (on angle)")
}

//Update GUI so that user can see what demo values are
function updateForcesGUI() {
  for (let controller of forcesGUI.controllersRecursive()) {
        controller.updateDisplay()
      }
}