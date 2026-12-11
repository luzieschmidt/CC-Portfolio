//https://docs.google.com/document/d/1Pu54AAmWTzlogQIA9EMD9tJdWg3w5aTIEQGhoCPWQgs/edit?tab=t.0
let memories = [];
let selectedDay = "All";

let days = ["All", "Mon", "Tue", "Wed",
	"Thu", "Fri", "Sat", "Sun"];

let buttons = [];
let hoveredMemory = null; //chat gbt

let palette = {
  joyful: "#FFD447",
  angry: "#F25A54",
  fearful: "#A68BE8",
  sad: "#69B8EF",
  anxious: "#F49B59",
  bored: "#A6A9B8",
};

// data collected october 12-18
// each entry shows [day, emotion, intensity, time]

let entries = [

  // monday
  ["Mon", "joyful", 4, "6:00PM"],
  ["Mon", "bored", 3, "9:00PM-10:00PM"],

  // tuesday
  ["Tue", "joyful", 4, "12:00PM"],
  ["Tue", "bored", 3, "1:00PM"],
  ["Tue", "joyful", 1, "3:00PM"],
  ["Tue", "anxious", 4, "4:00PM-6:00PM"],
  ["Tue", "fearful", 3, "4:00PM-6:00PM"],
  ["Tue", "bored", 2, "5:00PM-6:00PM"],
  ["Tue", "anxious", 3, "6:00PM"],
  ["Tue", "fearful", 4, "6:00PM"],
  ["Tue", "joyful", 5, "6:30PM"],
  ["Tue", "fearful", 4, "7PM-9PM"],
  ["Tue", "anxious", 5, "7PM-9PM"],
  ["Tue", "joyful", 2, "9:00PM"],

  // wednesday
  ["Wed", "angry", 5, "8:00AM-1:00PM"],
  ["Wed", "anxious", 5, "8:00AM-1:00PM"],
  ["Wed", "sad", 4, "1:00PM"],
  ["Wed", "anxious", 4, "1:00PM"],
  ["Wed", "joyful", 3, "2:00PM"],
  ["Wed", "sad", 4, "3:00PM"],
  ["Wed", "joyful", 3, "4:00PM-Late Night"],

  // thursday
  ["Thu", "joyful", 2, "12:00PM"],
  ["Thu", "bored", 2, "2:00PM"],
  ["Thu", "joyful", 3, "2:20PM"],
  ["Thu", "angry", 3, "2:30PM"],
  ["Thu", "anxious", 4, "3:00PM"],
  ["Thu", "fearful", 4, "3:30PM"],
  ["Thu", "angry", 5, "4:00PM"],
  ["Thu", "joyful", 3, "5:00PM-10:00PM"],
  ["Thu", "sad", 2, "10:00PM"],
  ["Thu", "joyful", 2, "After 10:00PM"],

  // friday
  ["Fri", "bored", 2, "11:00AM-12:00PM"],
  ["Fri", "anxious", 4, "12:00PM-3:00PM"],
  ["Fri", "joyful", 2, "3:00PM-6:00PM"],
  ["Fri", "joyful", 4, "8:00PM-2:00AM"],
  ["Fri", "anxious", 2, "3:00AM-4:00AM"],
  ["Fri", "sad", 2, "3:00AM-4:00AM"],

  // saturday
  ["Sat", "anxious", 1, "11:00AM-12:00PM"],
  ["Sat", "joyful", 5, "1:00PM-4:00PM"],
  ["Sat", "joyful", 2, "5:00PM-7:00PM"],
  ["Sat", "joyful", 3, "8:00PM-11:00PM"],
  ["Sat", "angry", 3, "12:00AM-12:30AM"],
  ["Sat", "joyful", 3, "1:00AM-3:00AM"],

  // sunday
  ["Sun", "bored", 2, "12:00PM-2:00PM"],
  ["Sun", "joyful", 5, "2:00PM-3:00PM"],
  ["Sun", "joyful", 2, "4:00PM-7:00PM"],
  ["Sun", "joyful", 3, "8:00PM-10:00PM"],
  ["Sun", "anxious", 3, "11:00PM-1:00AM"],
  ["Sun", "joyful", 2, "1:00AM–2:00AM"]

];

function setup() {
let canvas = createCanvas(900, 650);
canvas.parent("sketch-container");
  textFont("Arial");

  // creating one floating bubble for every data entry
  for (let i = 0; i < entries.length; i++) { //go through all emotional entries one by one
    let e = entries[i]; 
//https://p5js.org/reference/p5/Array/
//https://openprocessing.org/@luzie_schmidt/3036943
    let radius = map(e[2], 1, 5, 14, 38); //how big the bubble is (1/5 scale)-(14-38pixels scale)

    memories.push({ //creating the bubble
      day: e[0],
      emotion: e[1],
      intensity: e[2],
      time: e[3],

		//make it a random position
      x: random(100, width - 100),
      y: random(175, height - 125),

		//make it move
      vx: random(-0.35, 0.35), //horizontal speed
      vy: random(-0.35, 0.35), //vertical speed

      r: radius, //size of bubble based on intensity
    });
  }

  //creates day selection buttons
  for (let i = 0; i < days.length; i++) { //going through every day
	//oppr.org/s/vTUYLX2L (push)
    buttons.push({ //adding new button to list
      name: days[i], //giving name to button
      x: 35 + i * 105, //placing each button next to the previous one
      y: 105, //same height
      w: 95, //wide
      h: 34 //tall
    });
  }
}

function draw() {
  drawBackground();
  drawHeader();
  drawButtons();

  //only shows bubbles for the selected day
  // chat gbt!
  let visible = memories.filter( //goes through all memory bubbles and picks only the ones that match
    m => selectedDay === "All" || //represents one memory bubble, tells the computer what to check for each bubble
      //|| → Means OR
		m.day === selectedDay //checks whether the bubble belongs to the day clicked
  );

  hoveredMemory = null; //chat means no bubble is selected by the mouse yet

  //moving bubbles
  for (let m of visible) { //goes through every visible bubble( m represents one bubble)
    m.x += m.vx; 
   //bubble's horizontal position
	//how fast bubble moves left or right
	  
   //bounce off sides
	  
   //if bubble touches the left edge move right
	if (m.x < m.r + 25) { //so doesnt sink in sides
	  m.vx = m.vx * -1;
	}
	
	//if bubble touches right edge move left
	if (m.x > width - m.r - 25) {
	  m.vx = m.vx * -1;
	}
	
	//if bubble touches the top move down
	if (m.y < 170 + m.r) { //170 so doesnt touch text
	  m.vy = m.vy * -1;
	}
	
	//if bubble touches the bottom move up
	if (m.y > height - 95 - m.r) {
	  m.vy = m.vy * -1;
	}
	  

    //detects mouse hovering
    if (
      dist(mouseX, mouseY, m.x, m.y) < m.r //https://p5js.org/reference/p5/dist/
    ) {
      hoveredMemory = m;
    }
  }
	
  //chat gbt
  //draw all bubbles
  for (let m of visible) {
    if (m !== hoveredMemory) {
      drawBubble(m, false);
    }
  }
	/*
	for (let m of visible) → Goes through every visible bubble, one by one
	m → Represents one bubble
	if → Checks a condition
	!== → Means "is not equal to"
	hoveredMemory → The bubble your mouse is currently touching
	drawBubble(m, false) → Draws the bubble normally, without making it bigger
	*/

  //draw hovered bubble on top
  if (hoveredMemory) { //if touch bubble grow bigger basically
    drawBubble(hoveredMemory, true);
  }

  drawFooter(visible); //data bottom lol

  //show info when hovering
  if (hoveredMemory) {
    drawTooltip(hoveredMemory); //own fucntion
  }
}

function drawBackground() {
  background("#101329");

  noStroke();

  //stars
  randomSeed(12); //https://p5js.org/reference/p5/randomSeed/

  //oppr.org/s/2eyuEX7Q
  for (let i = 0; i < 85; i++) {
    let x = random(width);
    let y = random(155, height - 65);

    fill(255,255,255,random(20, 75)); //random transparency whcih makes some stars slightly brighter

    circle(x, y, random(1, 3)); //star itself
  }
}

function drawHeader() {
  noStroke();
  textAlign(CENTER);

  fill(255);
  textStyle(BOLD);
  textSize(30);

  text(
    "INSIDE MY MIND",
    width / 2,
    43
  );

  textStyle(NORMAL);
  fill(175, 176, 207);
  textSize(13);

  text(
    "A collection of feelings | October 12–18",
    width / 2,
    68
  );
}

function drawButtons() { 
  textAlign(CENTER, CENTER);
  textSize(12);

  for (let b of buttons) { //chatgt prompt:Can you help me create buttons in p5.js for each day of the week? I want to be able to click on a day to ONLY see the emotion bubbles from that day. selected button should turn white so I can see which day I'm looking at while other buttons stay dark.
    let active = selectedDay === b.name; //chatgt

    stroke(
      active ? "#FFFFFF" : "#51536E"
    );

    strokeWeight(1);

    fill(
      active ? "#FFFFFF" : "#242840"
    );

    rect(b.x,b.y,b.w,b.h,18); //button case with corners etc

    noStroke();

    fill(
      active ? "#17182D" : "#CCCCDF"
    );

    text(b.name,b.x + b.w / 2, b.y + b.h / 2); //write the day name in center 
  }
}

function drawBubble(m, hovered) { //increase bubble size wehn hoverd
  let c = color(palette[m.emotion]); // of bubble of certain emotion

  let r = m.r * (hovered ? 1.15 : 1); //increase

  noStroke();

  //outer circle so it "glows"  
  for (let i = 5; i >= 1; i--) { // 5 circles around so repeat 5 times 
    let glow = color(c); //same color

    glow.setAlpha(
    5 + (6 - i) * 3); // more transpartent to outside
    fill(glow);
    circle(m.x,m.y,r * 2 + i * 11);
  }

  //main memory
  for (let i = 10; i >= 0; i--) { //repeat code so more shine
	 //https://p5js.org/reference/p5/lerpColor/
    let layer = lerpColor( //mix colors 
      c, //yellow
      color(255), //white
      (10 - i) * 0.025 //how much white to mix into original color - chat gbt prompt: how to make colors mix a certain amount
    );

    layer.setAlpha(210); //color a bit transparent

    fill(layer);

    circle(m.x,m.y,r * 2 * (0.65 + i * 0.035)); //fill circle
  }

  //highlight on bubble
  fill(255, 255, 255, 90);

  ellipse(
    m.x - r * 0.3,
    m.y - r * 0.35,
    r * 0.65,
    r * 0.32
  );
}

function drawTooltip(m) { //shows information about bubble im hovering
  let x = constrain(
    mouseX + 16, //place next to mouse and stay in limit
    10,
    width - 195 // dont go past edges
  );

  let y = constrain( //same thing but bototm
    mouseY - 80,
    160,
    height - 115
  );

  //menu background
  fill(18, 21, 42, 245);
  stroke(120, 120, 160, 100);
  strokeWeight(1);

  rect(x,y,185,85,12);

  noStroke();
  textAlign(LEFT);

  //emotion name
  fill(palette[m.emotion]);
  textStyle(BOLD);
  textSize(16);

  text(m.emotion,x + 13,y + 24); //placement

  //text below
  //intensity
  fill(220);
  textStyle(NORMAL);
  textSize(12);

  text(
    "Intensity: " + m.intensity + "/5",
    x + 13,
    y + 46
  );

  //day and time
  text(
    m.day + " | " + m.time,
    x + 13,
    y + 66
  );
}

function drawFooter(visible) { //footer
  noStroke();

  fill(185, 187, 212);
  textAlign(CENTER);
  textSize(12);

  text(
    visible.length +
    " emotional memories  •  Hover to explore",
    width / 2,
    height - 60
  );

  //emotion color legend with spacing etc
  let labels = Object.keys(palette);

  let spacing = 94;

  let start =
    width / 2 -
    (labels.length - 1) * spacing / 2;

  for (let i = 0; i < labels.length; i++) { //correct color
    let x = start + i * spacing;
  //chat gbt:How can I make sure each emotion gets the correct color from my color palette?
    fill(palette[labels[i]]);

    circle(x,height - 27,9);

    fill(190, 191, 210);
    textSize(10);

    text(labels[i],x,height - 10);
  }
}

function mousePressed() { // on day 
  // Switch between days
  for (let b of buttons) {
    if (
      mouseX > b.x &&
      mouseX < b.x + b.w &&
      mouseY > b.y &&
      mouseY < b.y + b.h
    ) {
      selectedDay = b.name;
    }
  }
}
