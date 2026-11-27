"use strict"

class KinematicsSimulation {
  
  constructor(v, a) {
    this.airResistance = false
    
    this.selectedItem = params.item
    this.currentItem = null
    
    this.initialVelocity = v
    this.launchAngle = radians(a)

    this.launchHistory = []
  }

  launch() {    
    if (this.selectedItem === null) {
      return
    }
    
    if (this.currentItem && this.currentItem.onGround) {
      this.launchHistory.push(this.currentItem)
      this.currentItem.isLaunched = false
    }

    this.currentItem = null
    this.currentItem = this.selectedItem
    this.currentItem.isLaunched = true

    this.initialVelocity = params.initialVelocity
    this.launchAngle = params.launchAngle
    
    this.currentItem.velocity.set(cos(this.launchAngle) * this.initialVelocity, -sin(this.launchAngle) * this.initialVelocity)    
  }

  update() {
    this.currentItem.updatePosition()
    this.currentItem.display()

    if (this.selectedItem) {
      this.selectedItem.display()
    }
  }

  select(item) {
    this.selectedItem = item
  }
}