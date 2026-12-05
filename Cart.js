"use strict"
class Cart {
  constructor() {
    this.mass = 700
    this.isPlaying = false
    
    //Store the initial height of the cart in pixels and set its position
    this.initialHeight = energyParams.initialHeight * PIXELS_PER_METER
    
    this.position = createVector(0, groundY - this.initialHeight)

    //Keep track of angle of sloped part of track and set it to the angle of the cart to begin
    this.slopeAngle = atan(this.initialHeight/slopeEndX)
    this.angle = this.slopeAngle

    this.initialVelocity = energyParams.initialVelocity
    this.speed = this.initialVelocity
    
    //Calculate the two forms of energy the cart has at the start and total energy
    this.gravitationalPotentialEnergy = this.mass * gravity * energyParams.initialHeight

    this.kineticEnergy = 0.5 * this.mass * pow(this.initialVelocity, 2)

    this.initialTotalEnergy = this.gravitationalPotentialEnergy + this.kineticEnergy
  }

  reset() {
    //Store the initial height of the cart in pixels and set its position
    this.initialHeight = energyParams.initialHeight * PIXELS_PER_METER
    this.position = createVector(0, groundY - this.initialHeight)

    //Update slopeAngle and angle
    this.slopeAngle = atan(this.initialHeight/slopeEndX)
    this.angle = this.slopeAngle

    this.initialVelocity = energyParams.initialVelocity
    this.speed = this.initialVelocity
    
    //Calculate the two forms of energy the cart has at the start
    this.gravitationalPotentialEnergy = this.mass * gravity * energyParams.initialHeight

    this.kineticEnergy = 0.5 * this.mass * pow(this.initialVelocity, 2)

    this.initialTotalEnergy = this.gravitationalPotentialEnergy + this.kineticEnergy
  }

  update() {
    if (!this.isPlaying) {
      return
    }

    //Track frame time (in seconds)
    let dt = deltaTime/1000

    //If on the sloped track, calculate how much to increase the cart's position by according to angle
    if (this.position.x < slopeEndX) {
      this.angle = this.slopeAngle

      //Use the law of conservation of mass to calculate the current kinetic energy and speed of the cart
      let currentHeight = max(0, (groundY - this.position.y)/PIXELS_PER_METER)
      this.gravitationalPotentialEnergy = this.mass * gravity * currentHeight;
      this.kineticEnergy = max(0, this.initialTotalEnergy - this.gravitationalPotentialEnergy);
      this.speed = sqrt((2 * this.kineticEnergy) / this.mass)

      //Update position
      this.position.x += cos(this.angle) * this.speed * PIXELS_PER_METER * dt
      this.position.y += sin(this.angle) * this.speed * PIXELS_PER_METER * dt

      // Snap cleanly onto the flat track if the cart crossed slopeEndX this frame
      if (this.position.x >= slopeEndX) {
        this.position.y = groundY;
        this.angle = 0;
      }
    }

    //If it's on the flat part of the track, gravitational potential energy is 0 and kinetic energy is maxed out
    else {
      this.angle = 0;
      this.position.y = groundY;
      this.gravitationalPotentialEnergy = 0;
      this.kineticEnergy = this.initialTotalEnergy;
      this.speed = sqrt((2 * this.kineticEnergy) / this.mass);

      this.position.x += this.speed * PIXELS_PER_METER * dt;
    }

    // Stop cleanly at the right edge of the screen
    let maxRightX = width - cartImg.width / 2;
    if (this.position.x >= maxRightX) {
      this.position.x = maxRightX;
      this.isPlaying = false;
    }
  }
  
  display() {
    //Display the image at the correct coordinates, rotating only the image 
    push()
    imageMode(CENTER)
    //Move the origin onto the roller coaster track
    translate(this.position.x, this.position.y)

    //Rotate the cart to match the slope of the track
    rotate(this.angle)

    //Offset the cart slighly upward so that the wheels are on the track
    image(cartImg, 0, -cartImg.height/2 - 5)

    pop()

    noStroke()
    textSize(18)
    textFont("Helvetica")
    fill(0)
    //Show Energy and adjust position of velocity depending on which the user is choosing to see
    textAlign(LEFT)
    if (energyParams.showEnergy) {
      text(`Gravitational Potential: ${nf(this.gravitationalPotentialEnergy, 0, 2)} J`,
           min(this.position.x + cartImg.width/2, width - 250), 
           this.position.y - cartImg.height + (this.angle === this.slopeAngle ? -5: -45)
          )
      
      text(`Kinetic: ${nf(this.kineticEnergy, 0, 2)} J`, 
           min(this.position.x + cartImg.width/2, width - 250), 
           this.position.y - cartImg.height + (this.angle === this.slopeAngle ? 10: -30)
          )
      
      if (energyParams.showSpeed) {
        text(`Speed: ${nf(this.speed, 0, 2)} m/s`,
             min(this.position.x + cartImg.width/2, width - 250), 
             this.position.y - cartImg.height + (this.angle === this.slopeAngle ? 25: -15)
            )
      }
    }

    else if (energyParams.showSpeed) {
      text(`Speed: ${nf(this.speed, 0, 2)} m/s`, 
           min(this.position.x + cartImg.width/2, width - 250), 
           this.position.y - cartImg.height + (this.angle === this.slopeAngle ? 25: -15)
          )
    }
  }
  
}