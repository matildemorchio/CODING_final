let sunHeight = 240;
let redVal = 35;
let greenVal = 15;
let blueVal = 85;

function setup() {
  createCanvas(360, 200);
  noStroke();
}

function draw() {

  background(redVal, greenVal, blueVal);

  if (sunHeight > 150) {

    fill("#FFFFFF");

    circle(30, 25, 4);
    circle(85, 40, 5);
    circle(150, 20, 3);
    circle(230, 35, 5);
    circle(310, 25, 4);

  }

  fill("#FFDB58");
  circle(180, sunHeight, 85);

  fill("#FFE0F0");

  ellipse(60, 65, 65, 20);
  ellipse(85, 60, 45, 25);
  ellipse(290, 55, 65, 20);
  ellipse(315, 50, 45, 25);

  fill("#A855F7");
  triangle(-50, 200, 80, 85, 230, 200);

  fill("#EC4899");
  triangle(120, 200, 270, 70, 410, 200);

  fill("#7C3AED");
  triangle(-20, 200, 155, 120, 310, 200);

  fill("#86EFAC");
  rect(0, 185, 360, 15);

  if (sunHeight > 55) {
    sunHeight = sunHeight - 0.6;
  }

  if (sunHeight < 200) {

    if (redVal < 250) {
      redVal = redVal + 0.9;
    }

    if (greenVal < 170) {
      greenVal = greenVal + 0.65;
    }

    if (blueVal < 210) {
      blueVal = blueVal + 0.55;
    }

  }

}

function mousePressed() {

  sunHeight = 240;
  redVal = 35;
  greenVal = 15;
  blueVal = 85;

}
