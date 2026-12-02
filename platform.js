export class Platform {
  constructor(x, y, range, moving, breaking = false) {
    this.x = x;
    this.y = y;
    this.range = range;
    this.w = 100;
    this.h = 30;
    this.moving = moving;
    this.speed = moving ? 2 : 0;
    this.maxX = x + this.range;
    this.minX = x - this.range;

    this.breaking = breaking;
    this.broken = false;
    this.fallSpeed = 0;
  }

  drawPlatform() {
    if (this.breaking) {
      fill(this.broken ? "#FFFD74" : "red");
    } else {
      fill(this.moving ? "pink" : "lightblue");
    }
    rect(this.x, this.y, this.w, this.h);
  }

  // make platform move
  movePlatform() {
    if (this.broken) {
      this.fallSpeed += 0.5;
      this.y += this.fallSpeed;
      return;
    }

    this.x += this.speed;

    if (this.x > this.maxX || this.x < this.minX) {
      this.speed = -this.speed;
    }
  }
}

