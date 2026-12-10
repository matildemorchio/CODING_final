let game = function(p) {

  p.setup = function() {
    let canvas = document.getElementById("pong-canvas");
    p.createCanvas(400, 400, p.P2D, canvas);
  };

  p.draw = function() {
    p.background(0);
    p.fill(255);
    p.circle(200, 200, 50);
  };

};

new p5(game);
function resetBall() {
  ballPosX = width / 2;
  ballPosY = height / 2;
  ballSpeedX = random([-3, 3]);
  ballSpeedY = random([-1, 1]);
}

function mousePressed() {
  if (isLooping() === false) {
    resetBall();
    loop();
  }
}