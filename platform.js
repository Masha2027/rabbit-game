export class Platform {
  constructor(x, y, range, moving, breaking = false) {
    this.x = x;
    this.y = y;
    this.range = range;
    this.w = 100;
    this.h = 30;
    this.moving = moving;
    this.speed = moving ? 2 : 0; //ternary operator
    this.maxX = x + this.range; //limit of movement is calucated
    this.minX = x - this.range; 

    this.breaking = breaking;
    this.broken = false;
    this.fallSpeed = 0;
  }

  drawPlatform() {//booleans for colours of the platforms
    if (this.breaking) {
      fill(this.broken ? "#FFFD74" : "red");
    } else {
      fill(this.moving ? "pink" : "lightblue");
    }
    rect(this.x, this.y, this.w, this.h);
  }

  // make platform move and/or break
  movePlatform() {
    if (this.broken) { //decides is platforms breaks and the rest continues
      this.fallSpeed += 0.5; //increases speed
      this.y += this.fallSpeed; //moves platform down with that speed
      return; //makes sure falling platforms doesnt go sideways
    }

    this.x += this.speed; //sideways movement

    if (this.x > this.maxX || this.x < this.minX) { 
      this.speed = -this.speed; //boundries of sideway movements
    }
  }
}
