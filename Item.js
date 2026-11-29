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

    this.acceleration = createVector(0, 9.8)

    //Store all past positions
    this.trail = []
    
    this.image = img
    
    this.isLaunched = false
    this.onGround = false
    
    this.distanceTravelled = 0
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

    image(this.image, this.position.x, this.position.y, this.width, this.height)
  }

  updatePosition() {
    if (!this.isLaunched || this.onGround) {
      return
    }
    
    //Store the number of seconds that have passed
    let dtSeconds = deltaTime/1000
    
    //Update velocity
    this.velocity.x += this.acceleration.x * dtSeconds
    this.velocity.y += this.acceleration.y * dtSeconds

    //Update position
    this.position.x += this.velocity.x * PIXELS_PER_METER * dtSeconds
    this.position.y += this.velocity.y * PIXELS_PER_METER * dtSeconds

    //Add current position to trail
    this.trail.push(this.position.copy())
    
    if (this.position.y >= height - 30 && this.velocity.y > 0) {
      this.position.y = height - 30
      this.onGround = true
      this.distanceTravelled = this.position.x/PIXELS_PER_METER
    }
  }

  applyForce(force) {
    this.acceleration.x += force.x/this.mass
    this.acceleration.y += force.y/this.mass
  }
}