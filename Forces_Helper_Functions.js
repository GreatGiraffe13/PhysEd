"use strict"

function calculateAcceleration(appliedForce, mass, currentVelocity, angle = 0) {
  if (angle === 0) {
    let friction = calculateFriction(mass, currentVelocity, 0)
    let netForce = appliedForce - friction
  
    //If they're stopped, stop them completely, otherwise return their accleration
    if (currentVelocity <= 0 && netForce <= 0) {
      return 0
    }
    else {
      return netForce/mass
    }
  }
  //Calculate the correct forces given the angle
  else {
    let friction = calculateFriction(mass, currentVelocity, angle)
    let gravityParallel = mass * gravity * sin(angle)
    let netForce = appliedForce - friction - gravityParallel
    
    return netForce/mass
  }
}

function calculateFriction(mass, currentVelocity, angle = 0) {
  //If the slope is flat, calculate friction regularly
  if (angle === 0) {
    let normalForce = mass * 9.8

    //If box is at rest use static coefficient of friction, otherwise kinetic
    if (currentVelocity === 0) {
      return staticCoefficientOfFriction * normalForce
    }
    else {
      return kineticCoefficientOfFriction * normalForce
    }
  }
  //Otherwise, account for the fact that normal force is equal to gravity in the y direction
  else {
    let normalForce = mass * gravity * cos(angle);

    // If box is at rest use static coefficient of friction, otherwise kinetic
    if (currentVelocity === 0) {
      return staticCoefficientOfFriction * normalForce;
    } else {
      return kineticCoefficientOfFriction * normalForce;
    }
  }
}