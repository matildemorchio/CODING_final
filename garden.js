new p5(function(p) {

  let flowerX = [];
  let flowerY = [];
  let flowerSize = [];
  let flowerColour = [];

  let flowerColours = [
    "#FF69B4",
    "#FFB703",
    "#A855F7",
    "#FF7849",
    "#FF4D8D",
    "#65D65B",
    "#38BDF8"
  ];

  function addFlower(x, y) {

    flowerX.push(x);
    flowerY.push(y);
    flowerSize.push(p.random(30, 85));
    flowerColour.push(p.random(flowerColours));

  }

  p.setup = function() {

    let canvas = p.createCanvas(
      p.windowWidth,
      p.windowHeight
    );

    canvas.parent("garden-container");

    for (let i = 0; i < 65; i++) {

      addFlower(
        p.random(p.width),
        p.random(p.height)
      );

    }

  };

  p.draw = function() {

    p.background("#A9F9ED");
    p.noStroke();

    for (let i = 0; i < flowerX.length; i++) {

      let x = flowerX[i];
      let y = flowerY[i];
      let size = flowerSize[i];

      let movement = p.sin(p.frameCount * 0.025 + i) * 3;

      p.fill(flowerColour[i]);

      p.circle(x, y - size / 3 + movement, size / 2);

      p.circle(x, y + size / 3 + movement, size / 2);

      p.circle(x - size / 3, y + movement, size / 2);

      p.circle(x + size / 3, y + movement, size / 2);

      p.fill("#FFE66D");

      p.circle(x, y + movement, size / 2.5);

      p.fill("#FFFFFF");

      p.circle(
        x - size / 12,
        y - size / 12 + movement,
        size / 10
      );

    }

  };

  document.addEventListener("click", function(event) {

    if (!event.target.closest(".console")) {

      addFlower(
        event.clientX,
        event.clientY
      );

    }

  });

  p.windowResized = function() {

    p.resizeCanvas(
      p.windowWidth,
      p.windowHeight
    );

  };

});