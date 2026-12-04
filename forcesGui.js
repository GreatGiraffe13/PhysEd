"use strict"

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
      },
    reset: function() {
      forcesSim.reset()
    },
    Demo1: function() {
      z = 1
      obj.mass = 90
      obj.pushForce= 470
      obj.angle = 0
      obj.showForces = true
      obj.showAcceleration = true
      },
    Demo2: function() {
      z = 1
      obj.mass = 90
      obj.pushForce= 300
      obj.angle = 0
      obj.showForces = true
      obj.showAcceleration = true
      },
    Demo3: function() {
      z = 1
      obj.mass = 90
      obj.pushForce= 441
      obj.angle = 0
      obj.showForces = true
      obj.showAcceleration = true
      }
  }
  forcesGUI.add( obj, 'pushBox').name("Start/Pause simulation");
  forcesGUI.add( obj, 'reset').name("Reset");
  forcesGUI.add( obj, 'mass', 50, 300, 5).name("Mass (Kg)");
  forcesGUI.add( obj, 'pushForce', 100, 500, 5).name("Push force (N)");
  forcesGUI.add( obj, 'angle', 0, 20, 1).name("Angle (Degrees)");
  forcesGUI.add( obj, 'showForces').name("Show forces");
  forcesGUI.add( obj, 'showAcceleration').name("Show acceleration");
  forcesGUI.add( obj, 'Demo1').name("Demo 1: Fa > Ff");
  forcesGUI.add( obj, 'Demo2').name("Demo 2: Fa < Ff")
  forcesGUI.add( obj, 'Demo3').name("Demo 3: Fa = Ff")
}