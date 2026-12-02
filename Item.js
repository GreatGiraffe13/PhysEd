//Item class for kinematics simulation
"use strict"

class Item {
  constructor(n, m, w, h, x, y, img) {
    this.name = n
    
    this.mass = m
    this.width = w
    this.height = h
    
    this.position = createVector(x, y)

    //Velocity and acceleration, in meters
    this.velocity = createVector(0, 0)
    this.totalVelocity = sqrt(pow(this.velocity.x, 2) + pow(this.velocity.y, 2))

    this.acceleration = createVector(0, 0)

    //Store all past positions
    this.trail = []
    
    this.image = img
    
    this.isLaunched = false
    this.onGround = false

    //Store where the item started to calculate the distance it travelled accurately
    this.spawnX = 0
      
    this.distanceTravelled = 0
    this.displayDistance = false
  }

  display() {
    //Draw the trail behind the item
    noFill()
    stroke(80, 80, 200)
    strokeWeight(2)
    beginShape()
    for (let pt of this.trail) {
      vertex(pt.x, pt.y)
    }
    endShape()
    
    imageMode(CENTER)
    textAlign(CENTER)
    fill(255, 0, 0)
    //If the object has landed and another item hasn't been launched yet, display its distance
    if (this.displayDistance) {
      fill(200, 0, 0)
      textSize(18)
      
      text(`Distance: ${this.distanceTravelled} meters`, min(this.position.x - this.width/2, width - 100), this.position.y - this.height)
    }
    
    image(this.image, this.position.x, this.position.y, this.width, this.height)
  }

  updatePosition(airResistance) {
    if (!this.isLaunched || this.onGround) {
      return
    }

    let dragForceX = 0
    let dragForceY = 0
    
    if (airResistance) {
      //Calculate drag force using a simplified equation with a drag coefficient of 0.02
      let dragForce = 0.02 * pow(this.totalVelocity, 2)
      dragForceX = (this.velocity.x/this.totalVelocity) * dragForce * -1
      dragForceY = (this.velocity.y/this.totalVelocity) * dragForce * -1
    }
    
    let gravityForce = gravity * this.mass

    //Update acceleration using forces
    this.acceleration.x = dragForceX/this.mass
    this.acceleration.y = (dragForceY + gravityForce)/this.mass
    
    //Store the number of seconds that have passed
    let dtSeconds = deltaTime/1000
    
    //Update velocity
    this.velocity.x += this.acceleration.x * dtSeconds
    this.velocity.y += this.acceleration.y * dtSeconds

    this.totalVelocity = sqrt(pow(this.velocity.x, 2) + pow(this.velocity.y, 2))

    //Update position
    this.position.x += this.velocity.x * PIXELS_PER_METER * dtSeconds
    this.position.y += this.velocity.y * PIXELS_PER_METER * dtSeconds

    //Add current position to trail
    this.trail.push(this.position.copy())
    
    if (this.position.y >= height - 20 && this.velocity.y > 0) {
      this.position.y = height - 20
      this.onGround = true

      //Account for where it started at the edge of the barrel of the cannon to measure distance more accurately
      this.distanceTravelled = nf((this.position.x - this.spawnX)/PIXELS_PER_METER, 0, 2)

      this.displayDistance = true
    }
  }

}