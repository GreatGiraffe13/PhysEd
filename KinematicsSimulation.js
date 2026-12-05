"use strict"

class KinematicsSimulation {
  
  constructor() {
    this.airResistance = false
    
    this.selectedItem = kinematicsParams.selection
    this.currentItem = null
    
    this.initialVelocity = kinematicsParams.initialVelocity
    this.launchAngle = kinematicsParams.launchAngle

    this.launchHistory = []

    this.launchNum = 1
  }

  loadItem() {
    //Select the correct item from the GUI and reset all of its fields
    for (let item of itemsArray) {
      if (kinematicsParams.selection === item.name) {
        this.selectedItem = item
        this.selectedItem.distanceTravelled = 0
        this.selectedItem.displayDistance = false
        break
      }
    }
    //Calculate where the item's starting position needs to be according to the cannon
    let pivotX = 73
    let pivotY = height - 50
    let barrelLength = 73
    let barrelOffsetY = -4

    //Store the x coordinate of where the item spawned to make distance travelled more accurate
    this.selectedItem.spawnX = pivotX + barrelLength * cos(kinematicsParams.launchAngle) + barrelOffsetY * sin(kinematicsParams.launchAngle)
    let spawnY = pivotY - barrelLength * sin(kinematicsParams.launchAngle) + barrelOffsetY * cos(kinematicsParams.launchAngle)
    
    this.selectedItem.position.set(this.selectedItem.spawnX, spawnY)
  }

  //Display the cannon at the correctly rotated angle
  displayCannon() {
    imageMode(CENTER)
    
    push()
    translate(75, height - 50)
    rotate(-1 * this.launchAngle)
    image(cannonImg, 0, 0)
    pop()
  }

  //Display x and y velocities if chosen
  displayVelocity() {
    circle(width - 500, 170, 10)
    
    if (this.currentItem) {
      strokeWeight(2)
      //Change size of lines depending on velocity
      line(width - 500, 170, width - 500 + this.currentItem.velocity.x * 4, 170)
      line(width - 500, 170, width - 500, 170 + this.currentItem.velocity.y * 4)

      textAlign(LEFT)
      textSize(16)
      textStyle(NORMAL)
      text(`Vx = ${nf(this.currentItem.velocity.x, 0, 2)} m/s`, width - 375, 175)
      //Actual y veloicty fipped since coordinate system is flipped
      text(`Vy = ${nf(-this.currentItem.velocity.y, 0, 2)} m/s`, width - 375, 200)
    }
  }
  
  launch() {  
    if (this.selectedItem === null) {
      return
    }

    //Update launch history
    if (this.currentItem && this.currentItem.onGround) {
      this.launchHistory.push([this.currentItem.name, this.currentItem.distanceTravelled])

    // Keep only the 5 most recent launches
    if (this.launchHistory.length > 5) {
      this.launchHistory.shift()
    }
      this.currentItem.isLaunched = false
      this.launchNum += 1
    }

    //Load the new item and reset stats
    this.loadItem()

    this.currentItem = this.selectedItem
    this.currentItem.onGround = false
    this.currentItem.isLaunched = true

    //Erase the previous trail
    this.currentItem.trail = []
    this.initialVelocity = kinematicsParams.initialVelocity
    this.launchAngle = kinematicsParams.launchAngle
    this.airResistance = kinematicsParams.airResistance
    
    this.currentItem.velocity.set(
      cos(this.launchAngle) * this.initialVelocity, 
      -sin(this.launchAngle) * this.initialVelocity
    )    
  }

  update() {
    //Update the item's position and display launch history
    if (this.currentItem) {
      this.currentItem.updatePosition(this.airResistance)
      
      this.displayLaunchHistory()
      this.displayCannon()
      
      this.currentItem.display()
    } else if (this.selectedItem) {
      this.selectedItem.display()
    }
  }

  displayLaunchHistory() {
    let x = 10
    let y = 220
    let spacing = 30

    //Draw the background and title text for the launchHistory
    fill(220, 220, 220)
    noStroke()
    rect(5, 160, 265, this.launchHistory.length * 32 + 40)
    
    textAlign(LEFT)
    textFont("Helvetica")
    fill(0)
    textSize(32)
    text("Recent Launches", 10, 180)

    stroke(0)
    strokeWeight(2)
    line(10, 195, 260, 195)

    
    //Show the 5 most recent launches
    for (let i = this.launchHistory.length - 1; i >= 0; i--) {
      if (this.launchHistory[i] !== null) {
        
        fill(0)
        strokeWeight(1)
        textSize(18)
        
        text(`${this.launchHistory[i][0]} - ${this.launchHistory[i][1]} m`, x, y)
        y += spacing
      }
    }
  }
}