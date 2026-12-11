let ballX = 200;
let ballY = 200;
let speedX = 3;
let speedY = 2;

let player1 = 160;
let player2 = 160;

let score1 = 0;
let score2 = 0;

let playing = false;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(0);

  stroke(100);
  line(200, 0, 200, 400);

  noStroke();
  fill(255);

  rect(15, player1, 10, 80);
  rect(375, player2, 10, 80);

  circle(ballX, ballY, 15);

  textSize(24);
  textAlign(CENTER);
  text(score1, 150, 35);
  text(score2, 250, 35);

  if (playing === false) {
    textSize(18);
    text("CLICK TO START", 200, 250);
  }

  if (playing === true) {

    if (keyIsDown(87) && player1 > 0) {
      player1 = player1 - 5;
    }

    if (keyIsDown(83) && player1 < 320) {
      player1 = player1 + 5;
    }

    if (keyIsDown(UP_ARROW) && player2 > 0) {
      player2 = player2 - 5;
    }

    if (keyIsDown(DOWN_ARROW) && player2 < 320) {
      player2 = player2 + 5;
    }

    ballX = ballX + speedX;
    ballY = ballY + speedY;

    if (ballY < 8 || ballY > 392) {
      speedY = -speedY;
    }

    if (ballX < 33 && ballX > 15 &&
        ballY > player1 && ballY < player1 + 80 &&
        speedX < 0) {
      speedX = -speedX;
    }

    if (ballX > 367 && ballX < 385 &&
        ballY > player2 && ballY < player2 + 80 &&
        speedX > 0) {
      speedX = -speedX;
    }

    if (ballX < 0) {
      score2 = score2 + 1;
      resetBall();
    }

    if (ballX > 400) {
      score1 = score1 + 1;
      resetBall();
    }
  }
}

function resetBall() {
  ballX = 200;
  ballY = 200;
  speedX = -speedX;
  playing = false;
}

function mousePressed() {
  playing = true;
}
