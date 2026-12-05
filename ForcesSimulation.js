"use strict"
class ForcesSimulation {
  constructor() {
    this.position = createVector(130, 500)
    this.velocity = createVector(0, 0)
    this.acceleration = createVector(0, 0)
    this.pixelsPerMeter = 18
  }

  //Reset the simulation to default fields and pause
  reset() {
    z = -1;
    obj.angle = 0;
    obj.mass = 50;
    obj.pushForce = 100;
    obj.showForces = false;
    obj.showAcceleration = false;

    this.position.set(130, 500);
    this.velocity.set(0, 0);
    this.acceleration.set(0, 0);
  }
  
  update() {
    angleMode(DEGREES)
    let dt= deltaTime/1000

    if (z === 1) {
      if (obj.angle === 0) {
        //Use flat ground physics
        this.acceleration.x = calculateAcceleration(obj.pushForce, obj.mass, this.velocity.x, 0);
        this.acceleration.y = 0;
    
        this.velocity.x += this.acceleration.x * dt;

        //Make sure it doesn't decelerate on the flat ground
        if (this.velocity.x < 0) {
          this.velocity.x = 0;
        }

        //Update x position and keep y on the ground
        this.position.x += this.velocity.x * this.pixelsPerMeter * dt;
        this.position.y = 500;
      }

      else {
        //Use angled physics
        let speed = this.velocity.mag()

        //Calculate and apply appropriate acceleration
        let accelMag = calculateAcceleration(obj.pushForce, obj.mass, speed, obj.angle);

        this.acceleration.x = accelMag * cos(obj.angle)
        this.acceleration.y = -accelMag * sin(obj.angle)

        //Update velocity and position
        this.velocity.x += this.acceleration.x * dt
        this.velocity.y += this.acceleration.y * dt

        this.position.x += this.velocity.x * this.pixelsPerMeter * dt;
        this.position.y = 500 - this.position.x * tan(obj.angle);
      }

      // Wrap back to the start of the ground/hill if at end or to end if at start
      if (this.position.x > width) {
        this.position.set(0, 500);
      }
      if (this.position.x < 0) {
        if (this.angle === 0) {
          this.position.set(width, 500)
        }
        else {
          this.position.set(width, 500 - width * tan(obj.angle))
        }
      }     
    }

    else {
      // Reset velocity and acceleration when simulation is paused
      this.velocity.set(0, 0);
      this.acceleration.set(0, 0);

      // Keep box aligned with the ground if the angle slider changes while paused
      if (obj.angle === 0) {
        this.position.y = 500;
      } else {
        this.position.y = 500 - this.position.x * tan(obj.angle);
      }
    }
  }
  
  display() {
    imageMode(CORNER)
    angleMode(DEGREES)

    //Draw the ground
    noStroke();
    fill(170, 91, 1);
    if (obj.angle === 0) {
      rect(0, 500, width, 100);
    } else {
      let rampTopRightY = 500 - width * tan(obj.angle);
      quad(0, 500, width, rampTopRightY, width, height, 0, height);
    }
    
    //Draw box, person, and force arrows using the position field
    push()
    translate(this.position.x, this.position.y)
    if (obj.angle > 0) {
      rotate(-obj.angle)
    }

    //Draw box
    noStroke()
    fill(192, 192, 192)
    rect(0, -100, 100, 100)

    fill(0)
    stroke(0)

    //Show moving person
    if (z === 1) {
      image(personPushingImg, -150, -110)

      //Display forces affecting motion
      if (obj.showForces) {
        let speed = (obj.angle === 0 ? this.velocity.x : this.velocity.mag())
        let frictionForce = calculateFriction(obj.mass, speed, obj.angle);
  
        textSize(12);
        textAlign(LEFT);
        noStroke();
        text(obj.mass + "kg", 30, -50);

        //Display forces pushing box forward/backwards
        text("Fa: " + obj.pushForce + "N", 100, -75);
        text("Ff: " + nf(frictionForce, 0, 2) + "N", 0, -25);

        //If the slope is angled, show the force of gravity in the x direction
        if (obj.angle > 0) {
          let gravityParallel = obj.mass * gravity * sin(obj.angle);
          text("Fgx: " + nf(gravityParallel, 0, 2) + "N", 0, -10);
        }
  
        stroke(0);
        strokeWeight(2);
  
        // Applied Force Arrow
        line(110, -50, 160, -50);
        triangle(160, -60, 160, -40, 180, -50);
  
        // Friction Force Arrow
        line(-10, -25, -45, -25);
        triangle(-45, -35, -45, -15, -65, -25);
      }
    } 
    else {
      image(standingPersonImg, -155, -200)
    }
    pop()

    //Display acceleration if selected (horizontal acceleration if on angle)
    if (z === 1 && obj.showAcceleration) {
      let displayAccel = obj.angle === 0 ? this.acceleration.x : this.acceleration.mag();

      //Check if object is accelerating in the negative direction
      if (this.acceleration.x < 0) {
        displayAccel *= -1
      }
      
      noStroke();
      fill(255, 255, 255);
      rect(width - 450, 550, 450, 50);
      fill(0);
      textSize(40);
      textAlign(LEFT);
      text("Acceleration: " + round(displayAccel, 2) + "m/s²", width - 435, 585);
      textSize(12);
    }
    
  }
  
}