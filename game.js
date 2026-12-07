import { Rabbit } from "./character.js";
import { Platform } from "./platform.js";

const rabbit = new Rabbit(200, 300); //declares a variable rabbit, creates a new Rabbit from our rabbit class
let platforms = []; // the array - all platforms will be displayed here
let gameOver = false;
let gameStarted = false; //false = start screen is showing
const scrollLine = 300; //scrolling upward to make field infinity, 300 is natural number

// Function that makes one platform from the class and puts at end of the array
function createPlatform(x, y, range, moving, breaking = false) {
  const platform = new Platform(x, y, range, moving, breaking); //new platform from class
  platforms.push(platform); // added to end of the array
  return platform;
}

function randomGap() {
  //gaps between the platforms
  return Math.floor(Math.random() * 31) + 100;
}

function createRandomPlatform(y) {
  const range = Math.floor(Math.random() * 100) + 60; //distance platform moves to each side
  const x = Math.floor(Math.random() * (width - 100 - 2 * range)) + range; //keeps platform on screen, allowed zone to move
  const moving = Math.random() < 0.5; // half of platforms move
  const breaking = !moving && Math.random() < 0.5; //not moving? means can break 25% chance
  createPlatform(x, y, range, moving, breaking);
}

function fillPlatforms() {
  //creates platforms untill space above is full -loop
  let top = platforms[platforms.length - 1].y; //holds y-position of last platform in array (highest platform)
  while (top > -100) {
    top -= randomGap();
    createRandomPlatform(top);
  }
}

function resetGame() {
  platforms = [];
  gameOver = false;
  gameStarted = false; //goes back to the start screen

  rabbit.x = 220;
  rabbit.y = height - 140;
  rabbit.velocityY = 0;
  rabbit.jump();

  const startPlatform = createPlatform(rabbit.x - 20, height - 50, 0, false);
  fillPlatforms();
}

// 1 setup for the whole game
function setup() {
  createCanvas(500, 800);
  resetGame();
}

function findNextPlatform() {
  return platforms.find(function (platform) {
    return !platform.reached;
  });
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
