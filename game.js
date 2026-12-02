import { Rabbit } from "./character.js";
import { Platform } from "./platform.js";

const rabbit = new Rabbit(200, 300);
let platforms = []; // the list: all platforms will be displayed here
let gameOver = false;
let gameStarted = false; //false = start screen is showing
const scrollLine = 300;

// Function that makes one platform and puts it in the list
function createPlatform(x, y, range, moving, breaking = false) {
  const platform = new Platform(x, y, range, moving, breaking);
  platforms.push(platform);
  return platform;
}

function randomGap() {
  return Math.floor(Math.random() * 31) + 100;
}

function createRandomPlatform(y) {
  const range = Math. floor(Math.random() * 51) + 54;
  const x = Math.floor(Math.random() * (width - 100 - 2 * range)) + range;
  const moving = Math.random() < 0.5; // 5 from the 10 platforms are moving platforms
  const breaking = !moving && Math.random() < 0.5;
  createPlatform(x, y, range, moving, breaking);
}

function fillPlatforms() {
  let top = platforms[platforms.length - 1].y; //?
  while (top > -100) {
    top -= randomGap();
    createRandomPlatform(top);
  }
}

function resetGame() {
  platforms = [];
  gameOver = false;
  gameStarted = false; //goes back to the start scren

  rabbit.x = 220;
  rabbit.y = height - 140;
  rabbit.velocityY = 0;
  rabbit.jump();

  const startPlatform = createPlatform(rabbit.x - 20, height - 50, 0, false);
  startPlatform.reached = true;
  fillPlatforms();
}

// 1 setup for the whole game
function setup() {
  createCanvas(500, 800);
  resetGame();
}

function findNextPlatform() {
  return platforms.find((platform) => !platform.reached);
}

function updateGame() {
  // rabbit
  const previousBottom = rabbit.y + rabbit.h; // where the feet were before moving
  rabbit.fall();

  // Move the platforms
  for (const platform of platforms) {
    platform.movePlatform();
  }

  if (keyIsDown(LEFT_ARROW)) {
    rabbit.moveLeft();
  }
  if (keyIsDown(RIGHT_ARROW)) {
    rabbit.moveRight();
  }

  for (const platform of platforms) {
    if (platform.broken) continue;

    if (rabbit.isLandingOn(platform, previousBottom)) {
      rabbit.y = platform.y - rabbit.h;
      rabbit.jump();

      if (platform.breaking) {
        platform.broken = true;
      }

      for (const other of platforms) {
        if (other.y >= platform.y) {
          other.reached = true;
        }
      }
      break;
    }
  }

  //Scrolling
  if (rabbit.y < scrollLine) {
    const scrollAmount = scrollLine - rabbit.y;
    rabbit.y = scrollLine;

    for (const platform of platforms) {
      platform.y += scrollAmount;
    }
  }

  platforms = platforms.filter((platform) => platform.y < height + 50);

  fillPlatforms();

  const nextPlatform = findNextPlatform();
  if (
    nextPlatform &&
    rabbit.velocityY > 0 &&
    rabbit.y + rabbit.h > nextPlatform.y + nextPlatform.h
  ) {
    loseGame();
  }

  if (rabbit.y > height) {
    loseGame();
  }
}

function loseGame() {
  gameOver = true;
}

function drawLoseScreen() {
  push();
  noStroke();
  fill(0, 0, 0, 170);
  rect(0, 0, width, height);
  textAlign(CENTER, CENTER);
  fill("#e75dc9");
  textSize(46);
  text("Your Rabbit died", width / 2, height / 2 - 50);

  textSize(24);
  text("Press SPACE to save your Rabbit", width / 2, height / 2 + 60);
  pop();
}

function drawStartScreen() {
  push();
  noStroke();
  fill(0, 0, 0, 170);
  rect(0, 0, width, height);
  textAlign(CENTER, CENTER);
  fill("#e75dc9");
  textSize(46);
  text("Rabbit Doodle Jump", width / 2, height / 2 - 50);

  textSize(24);
  text("Press SPACE to start", width / 2, height / 2 + 60);
  pop();
}

// 1 draw for the whole game
function draw() {
  background("#00FFFF");

  if (gameStarted && !gameOver) { 
    updateGame();
  }

  for (const platform of platforms) {
    platform.drawPlatform();
  }
  rabbit.display();

  if (!gameStarted) {
    drawStartScreen();
  } else if (gameOver) {
    drawLoseScreen();
  }
}

function keyPressed() {
  if (key !== " ") return;

  if (!gameStarted) {
    gameStarted = true; // start screen -> play
  } else if (gameOver) {
    resetGame(); // lose screen -> start screen
  }
}
