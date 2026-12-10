new p5(function(p) {

  let sunHeight = 240;
  let redVal = 35;
  let greenVal = 15;
  let blueVal = 85;

  let sunriseCanvas;

  p.setup = function() {

    sunriseCanvas = p.createCanvas(360, 200);
    sunriseCanvas.parent("welcome-animation");

    p.noStroke();

  };

  p.draw = function() {

    p.background(redVal, greenVal, blueVal);

    if (sunHeight > 150) {

      p.fill("#FFFFFF");

      p.circle(30, 25, 4);
      p.circle(85, 40, 5);
      p.circle(150, 20, 3);
      p.circle(230, 35, 5);
      p.circle(310, 25, 4);

    }

    p.fill("#FFDB58");
    p.circle(180, sunHeight, 85);

    p.fill("#FFE0F0");

    p.ellipse(60, 65, 65, 20);
    p.ellipse(85, 60, 45, 25);
    p.ellipse(290, 55, 65, 20);
    p.ellipse(315, 50, 45, 25);

    p.fill("#A855F7");
    p.triangle(-50, 200, 80, 85, 230, 200);

    p.fill("#EC4899");
    p.triangle(120, 200, 270, 70, 410, 200);

    p.fill("#7C3AED");
    p.triangle(-20, 200, 155, 120, 310, 200);

    p.fill("#86EFAC");
    p.rect(0, 185, 360, 15);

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

  };

  p.mousePressed = function(event) {

    if (sunriseCanvas && event.target === sunriseCanvas.elt) {

      sunHeight = 240;
      redVal = 35;
      greenVal = 15;
      blueVal = 85;

    }

  };

});