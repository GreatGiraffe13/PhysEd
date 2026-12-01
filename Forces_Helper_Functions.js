function calculateAcceleration(appliedForce, mass, currentVelocity) {
  let friction = calculateFriction(mass, currentVelocity)

  let netForce = appliedForce - friction

  //If they're stopped, stop them completely, otherwise return their accleration
  if (currentVelocity <= 0 && netForce <= 0) {
    return 0
  }
  else {
    return netForce/mass
  }
}

function calculateFriction(mass, currentVelocity) {
  let normalForce = mass * 9.8

  //If box is at rest use static coefficient of friction, otherwise kinetic
  if (currentVelocity === 0) {
    return staticCoefficientOfFriction * normalForce
  }
  else {
    return kineticCoefficientOfFriction * normalForce
  }
}