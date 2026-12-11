// background
let backgrounds = [];
let currentBackground = 0;

// frog
let frog;

// mouth animation
let mouthW = 30;
let mouthH = 4;

// top bar movement
let topBarY = 30;

// bottom bar movement
let bottomBarY = 30;

// level
let lilypad;

// font
let customFont;

// selected cursor
let selectedTool = "🪰";

// frog getting bigger
let growthLevel = 0;
let maxGrowth = 10;

////////////////////////////////////////////////////////////////
// setup

async function setup() {

let canvas = createCanvas(450, 800);
canvas.parent("sketch-container");

  // font
  customFont = await loadFont("Coiny-Regular.ttf");

  // background
  backgrounds[0] =
    await loadImage("puddleBackground.jpg");

  // frog WITHOUT eyes
  frog =
    await loadImage("frog.png");

  // lilypad
  lilypad =
    await loadImage("lilypad.png");

}

////////////////////////////////////////////////////////////////
// draw

function draw() {

// BACKGROUND

image(backgrounds[currentBackground],0,0,450,800);

//////////////////////////////////////////////////////////////////
// topbar

push();

translate(0,topBarY);

// rectangle
fill(242, 232, 213);
stroke(51, 94, 55);
strokeWeight(2);
rect(90,10,270,45,30);

// POND
fill(51, 94, 55);
noStroke();
textSize(30);
textAlign(CENTER);
textFont(customFont);
text("POND",228,43);

// left arrow
push();
fill(242, 232, 213);
stroke(51, 94, 55);
strokeWeight(2);
rect(104,15.5,34,34,10);
pop();

fill(51, 94, 55);
noStroke();
textFont(customFont);
textSize(30);
textAlign(CENTER);

text("<",121,39);

// right arrow
push();
fill(242, 232, 213);
stroke(51, 94, 55);
strokeWeight(2);
rect(313,15.5,34,34,10);
pop();
    
fill(51, 94, 55);
noStroke();
textFont(customFont);
textSize(30);
textAlign(CENTER);
text(">",331,39);

//////////////////////////////////////////////////////////////////
// topbar level part

// rectangle

fill(242, 232, 213);
stroke(51, 94, 55);
strokeWeight(2);
rect(175, 60, 95, 25, 30);

// lilypad
push();
let lilypadWidth = 22;
let lilypadHeight = 20;

let lilypadX = 185;
let lilypadY = 63;
image(lilypad, lilypadX, lilypadY, lilypadWidth, lilypadHeight);
pop();

// level text

fill(51, 94, 55);
noStroke();
textSize(17);
textAlign(CENTER);
textFont(customFont);
text("Lv. 1", 230, 79);
    
pop();

//////////////////////////////////////////////////////////////////
// bottombar

push();

translate(0,bottomBarY);

// hidden square
push();
fill(242, 232, 213);
stroke(51, 94, 55);
strokeWeight(2);
rect(179, 629, 102, 80, 30);
pop();

// rectangle long
fill(242, 232, 213);
stroke(51, 94, 55);
strokeWeight(2);
rect(70, 650, 320, 70, 30);

// top square
push();
fill(242, 232, 213);
noStroke();
rect(180, 630, 100, 80, 30);
pop();

// greenbox
push();
fill(117, 167, 97);
stroke(51, 94, 55);
strokeWeight(2);
rect(190, 640, 82, 56, 20);
pop();

//////////////////////////////////////////////////////////////////
// white box 1
    
push();
fill(242, 232, 213);
stroke(51, 94, 55);
strokeWeight(2);
rect(85, 665, 40, 40, 15);
pop();

// worm
push();
textFont("Arial");
textSize(30);
textAlign(CENTER, CENTER);
text("🪱", 105, 687);
pop();

//////////////////////////////////////////////////////////////////
// white box #2

push();
fill(242, 232, 213);
stroke(51, 94, 55);
strokeWeight(2);
rect(135, 665, 40, 40, 15);
pop();

// beetle
push();
textFont("Arial");
textSize(30);
textAlign(CENTER, CENTER);
text("🪲", 155, 687);
pop();

//////////////////////////////////////////////////////////////////
//white box #3
    
push();
fill(242, 232, 213);
stroke(51, 94, 55);
strokeWeight(2);
rect(285, 665, 40, 40, 15);
pop();

// leaf
push();
textFont("Arial");
textSize(30);
textAlign(CENTER, CENTER);
text("🍃", 305, 686);
pop();

//////////////////////////////////////////////////////////////////
// white box #4

push();
fill(242, 232, 213);
stroke(51, 94, 55);
strokeWeight(2);
rect(335, 665, 40, 40, 15);
pop();

// waterdrop

push();
textFont("Arial");
textSize(30);
textAlign(CENTER, CENTER);
text("💧", 355, 686);
pop();
    
//////////////////////////////////////////////////////////////////
// flies text

fill(51, 94, 55);
noStroke();

textSize(14);
textAlign(CENTER);
textFont(customFont);

text("FLIES",230,710);

// fly
push();
textFont("Arial");
textSize(40);
textAlign(CENTER, CENTER);
text("🪰",231,672);
pop();

pop();

//////////////////////////////////////////////////////////////////
// frog getting bigger

let frogWidth =
  300 + growthLevel * 10;

let frogHeight =
  310 + growthLevel * 5;

// keep frog centered when growing

let frogX =
  225 - frogWidth / 2;

let frogY =
  270 - growthLevel * 2;

image(
  frog,
  frogX,
  frogY,
  frogWidth,
  frogHeight
);

//////////////////////////////////////////////////////////////////
// FACE

let leftEyeX = 160;
let rightEyeX = 300;

let eyeY = 360;

let mouthX = 233;
let mouthY = 380;

//////////////////////////////////////////////////////////////////
// EYES

let blinkCycle =
  frameCount % 300;

let leftBlinking =
  blinkCycle > 80 &&
  blinkCycle < 92;

let rightBlinking =
  blinkCycle > 210 &&
  blinkCycle < 222;

//////////////////////////////////////////////////////////////////
// left eye

push();

translate(
  leftEyeX,
  eyeY
);

// rotate left eye outward

rotate(
  radians(25)
);

stroke("BLACK");
strokeWeight(3);


if (leftBlinking) {

  // closed eye

  line(
    -18,
    0,
    18,
    0
  );

} else {

  // yellow eye

  fill("#FFF477");

  ellipse(
    0,
    0,
    58,
    70
  );


  // pupil

  fill("BLACK");
  noStroke();

  ellipse(
    0,
    0,
    27,
    42
  );

}


pop();


//////////////////////////////////////////////////////////////////
// right eye

push();

translate(
  rightEyeX,
  eyeY
);

// rotate right eye outward

rotate(
  radians(-25)
);


stroke("BLACK");
strokeWeight(3);


if (rightBlinking) {

  // closed eye

  line(
    -18,
    0,
    18,
    0
  );

} else {

  // yellow eye

  fill("#FFF477");

  ellipse(
    0,
    0,
    58,
    70
  );


  // pupil

  fill("BLACK");
  noStroke();

  ellipse(
    0,
    0,
    27,
    42
  );

}


pop();



//////////////////////////////////////////////////////////////////
// mouth

let overMouth =
  dist(
    mouseX,
    mouseY,
    mouthX,
    mouthY
  ) < 60;

let foodSelected =
  selectedTool == "🪰" ||
  selectedTool == "🪱" ||
  selectedTool == "🪲" ||
  selectedTool == "🍃" ||
  selectedTool == "💧";

//////////////////////////////////////////////////////////////////
// open mouth

if (
  overMouth &&
  foodSelected
) {

  mouthW = lerp(
    mouthW,
    75,
    0.12
  );

  mouthH = lerp(
    mouthH,
    80,
    0.12
  );

  // open mouth

  fill("BLACK");
  noStroke();

  ellipse(
    mouthX,
    mouthY + 18,
    mouthW,
    mouthH
  );


  // tongue

  fill("#E98B8B");
  noStroke();

  ellipse(
    mouthX,
    mouthY + 35,
    mouthW * 0.55,
    mouthH * 0.30
  );

}

//////////////////////////////////////////////////////////////////
// closed mouth

else {

  mouthW = lerp(
    mouthW,
    20,
    0.12
  );

  mouthH = lerp(
    mouthH,
    8,
    0.12
  );


  stroke("BLACK");
  strokeWeight(4);
  noFill();


  // left side

  line(
    mouthX - 18,
    mouthY + 8,
    mouthX,
    mouthY - 5
  );


  // right side

  line(
    mouthX,
    mouthY - 5,
    mouthX + 18,
    mouthY + 8
  );

}

//////////////////////////////////////////////////////////////////
// tool cursor

drawToolCursor();

} 

//////////////////////////////////////////////////////////////////
// draw tool curser

function drawToolCursor() {

  if (
    mouseX < 0 ||
    mouseX >= width ||
    mouseY < 0 ||
    mouseY >= height
  ) {
    cursor(ARROW);
    return;
  }

  noCursor();

  push();

  textFont("Arial");

  textSize(40);
  textAlign(CENTER, CENTER);

  noStroke();
  fill(0);

  text(
    selectedTool,
    mouseX,
    mouseY
  );

  pop();

}

//////////////////////////////////////////////////////////////////
// mouse pressed

function mousePressed() {

// check if frog eats

let mouthX = 233;
let mouthY = 380;

// distance around mouth
let overMouth =
  dist(mouseX,mouseY,mouthX,mouthY) < 60;

let foodSelected =
  selectedTool == "🪰" ||
  selectedTool == "🪱" ||
  selectedTool == "🪲" ||
  selectedTool == "🍃" ||
  selectedTool == "💧";

//////////////////////////////////////////////////////////////////
// feed frog

if (
  overMouth &&
  foodSelected
) {

  // frog gets bigger

  if (
    growthLevel < maxGrowth
  ) {

    growthLevel++;

  }
  // stop checking other clicks

  return;

}

//////////////////////////////////////////////////////////////////
// toolbar position

let toolbarMouseY =
  mouseY - bottomBarY;

//////////////////////////////////////////////////////////////////
// worm 🪱

if (
  mouseX > 85 &&
  mouseX < 125 &&
  toolbarMouseY > 665 &&
  toolbarMouseY < 705
) {

  selectedTool = "🪱";

  return;

}

//////////////////////////////////////////////////////////////////
// beetle 🪲

else if (
  mouseX > 135 &&
  mouseX < 175 &&
  toolbarMouseY > 665 &&
  toolbarMouseY < 705
) {

  selectedTool = "🪲";

  return;

}

//////////////////////////////////////////////////////////////////
// fly 🪰

else if (
  mouseX > 190 &&
  mouseX < 272 &&
  toolbarMouseY > 640 &&
  toolbarMouseY < 696
) {

  selectedTool = "🪰";

  return;

}

//////////////////////////////////////////////////////////////////
// leaf 🍃

else if (
  mouseX > 285 &&
  mouseX < 325 &&
  toolbarMouseY > 665 &&
  toolbarMouseY < 705
) {

  selectedTool = "🍃";

  return;

}

//////////////////////////////////////////////////////////////////
// water 💧

else if (
  mouseX > 335 &&
  mouseX < 375 &&
  toolbarMouseY > 665 &&
  toolbarMouseY < 705
) {

  selectedTool = "💧";

  return;

}

} 