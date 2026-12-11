function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent("garden-container");
canvas.mousePressed(plantFlower);
  background("#A9F9ED");
  noStroke();

  for (let i = 0; i < 65; i++) {
    flower(random(width), random(height));
  }
}

function draw() {
}

function plantFlower() {
  flower(mouseX, mouseY);
}

function flower(x, y) {

  let size = random(30, 85);
  let colour = random(0, 4);

  if (colour < 1) {
    fill("#FF69B4");
  } else if (colour < 2) {
    fill("#FFB703");
  } else if (colour < 3) {
    fill("#A855F7");
  } else {
    fill("#38BDF8");
  }

  circle(x, y - size / 3, size / 2);
  circle(x, y + size / 3, size / 2);
  circle(x - size / 3, y, size / 2);
  circle(x + size / 3, y, size / 2);

  fill("#FFE66D");
  circle(x, y, size / 2.5);

  fill("#FFFFFF");
  circle(x - size / 12, y - size / 12, size / 10);
}

 
