//https://docs.google.com/document/d/1jHdvLx62UMrmc0aCvjtCuaaiRVkXPO9SPWdJoKQqL9o/edit?usp=sharing
let gardenMap;
let player;
//let showGrayBox = true; //grid
let characterImage;
let beds = []; //flowers
let scene = 0; //beginning screen (with the start button)
let selectedBed = -1; //no flower bed selected (yet) - arrays start counting at 0, so -1 for nothing
let menuOpen = false; //closed
let collisionMap; //whats unwalkable

let sound; //background music
let waterSound; //sound when watering flowers
let clickSound; //menu sound


let traits = [
  "Kindness", "Courage", "Creativity", "Patience",
  "Humor", "Confidence", "Honesty", "Empathy"
];

let flowerColors = [
  "#f4a6b8", "#f5a25d", "#c7a2ed", "#a5a8ee",
  "#f5d66f", "#f5c35b", "#ffffff", "#8dc8f0"
];

/* original idea - but changed throughout process
let obstacles = [
  // trees
  {x: 55, y: 85, w: 60, h: 55}, //pink
  {x: 120, y: 80, w: 40, h: 55},
  {x: 400, y: 85, w: 50, h: 55},
  {x: 505, y: 120, w: 40, h: 55},
  {x: 88, y: 205, w: 40, h: 55},
  {x: 450, y: 245, w: 55, h: 55},

  // rocks (outside water)
  {x: 47, y: 314, w: 28, h: 20},
  {x: 300, y: 85, w: 30, h: 25},
  {x: 490, y: 310, w: 35, h: 25},

  // half tree pieces
  {x: 115, y: 311, w: 30, h: 20},
  {x: 385, y: 165, w: 45, h: 30},
  {x: 330, y: 305, w: 40, h: 35}
];
*/

//yellow planing spots
//where player can plant flowers
let plantingSpots = [
  {x: 175, y: 161},
  {x: 362, y: 125},
  {x: 390, y: 235},
  {x: 290, y: 320},
  {x: 78, y: 297}
];

async function setup() {
  let canvas = createCanvas(600, 400);
canvas.parent("sketch-container");

  //load images, characters, maps,fonts etc
  gardenMap = await loadImage("garden_map.png");
  gardenMap.resize(600, 400);
  gardenMap.loadPixels();
  collisionMap = await loadImage("collision_map.png");
  collisionMap.resize(600, 400);
  collisionMap.loadPixels();
  player = new Player(20, 200);
  characterImage = await loadImage("character.png");
  noSmooth();
  textFont("monospace");
  resetGame();
	
	//we need to import sound library in order to load sound
	//toggle on sound libary in sketch tab
	sound = await loadSound('gamesound.mp3')
	waterSound = await loadSound("waterSound.mp3");
	clickSound = await loadSound("click.mp3");
	sound.play()
	sound.loop()
}

function draw() {
  image(gardenMap, 0, 0, 600, 400);
	
  //first scene
  if (scene == 0) {
    beginning();
    return;
  } //1 is main game (walking around and planting flowers)
  //last scene
  if (scene == 2) {
    ending();
    return;
  }

  //pause movement when menu is open
  if (!menuOpen) {
    player.move();
  }

  // //draw blocked areas (grey box phase only)
  // if (showGrayBox) { //(bottom ai section-easier to see)
  //   drawCollisionOverlay();
  // }

  //planting spots
  fill(255, 230, 0, 130);
  noStroke;

  //draw rectangle(for flowers) on 5 planting spots
  rectMode(CENTER); //centers brown rectangles on planting spots
  for (let spot of plantingSpots) {
  rect(spot.x, spot.y, 30, 24);
  }

  // return to normal rectangle mode
  rectMode(CORNER);

  //draw flower beds
  //go through all 5 flower beds, update their growth and draw them
  for (let i = 0; i < beds.length; i++) {
    beds[i].grow();
    beds[i].show();
  }

	player.show(); //draw cat on screen

  //garden info
  gardenInformation();

  if (menuOpen) {
    drawMenu();
  }

  //check if all flowers have grown
  let finished = 0; //keeps track of how many flowers are fully grown

  for (let i = 0; i < beds.length; i++) {
    if (beds[i].stage == 3) {
      finished++; ////add 1 for each finished flower
    }
  }
//if all 5 flowers are grown and the menu is closed
//switch to ending screen (final)
  if (finished == 5 && !menuOpen) {
    scene = 2;
  }

  }

//click sound function
function playClick() {
  clickSound.play();
}

//player class
//oppr.org/s/f4OdTLml - class lesson
class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.speed = 3;
    this.radius = 7;
  }

  show() { 
  imageMode(CENTER);
  image(characterImage, this.x, this.y - 12, 40, 40);
  imageMode(CORNER);
  }

//https://p5js.org/reference/p5/keyIsDown/
  move() {
    let newX = this.x;
    let newY = this.y;

    if (keyIsDown(LEFT_ARROW)) {
      newX -= this.speed;
    }

    if (keyIsDown(RIGHT_ARROW)) {
      newX += this.speed;
    }

    if (keyIsDown(UP_ARROW)) {
      newY -= this.speed;
    }

    if (keyIsDown(DOWN_ARROW)) {
      newY += this.speed;
    }

    if (canWalk(newX, this.y)) { //check if position walkable
      this.x = newX;//horizontally and vertical
    }

    if (canWalk(this.x, newY)) {
      this.y = newY;//moving up and down
    }
  }
}

//check if position is blocked
function isBlocked(x, y) {
  x = floor(x);
  y = floor(y);

  //canvas boundaries
  if (x < 0 || x >= 600 || y < 0 || y >= 400) {
    return true;
  }

  //find pixel in collision map
  let index = 4 * (y * 600 + x);

  let r = collisionMap.pixels[index];
  let g = collisionMap.pixels[index + 1];
  let b = collisionMap.pixels[index + 2];

  //black areas are blocked
  if (r < 128 && g < 128 && b < 128) {
    return true;
  }

  return false;
}

//player collision
//(is player allowed to walk to the position)
//check the whole character from head to feet
function canWalk(x, y) {

  //check different points around the character
  for (let checkY = y - 22; checkY <= y -1; checkY += 4) { //top bottom
    for (let checkX = x - 5; checkX <= x + 5; checkX += 4) { //sides

      if (isBlocked(checkX, checkY)) {
        return false;
      }
    }
  }

  return true;
}

// needed in grey box phase

// //collision overlay
// //(transparent red squares on collusions)
// function drawCollisionOverlay() {
//   noStroke();
//   fill(255, 0, 0, 65);

//   for (let y = 0; y < 400; y += 4) {
//     for (let x = 0; x < 600; x += 4) {

//       if (isBlocked(x, y)) {rect(x, y, 4, 4);}
// 	}
//   }
// }
// // g for toggle on off - ai
// function keyPressed() {
//   if (key == "g" || key == "G") {
//     showGrayBox = !showGrayBox;
//   }

//scene 0 beginning
//entry menu/screen
function beginning() {
  player.show();

  //menu background
  fill("#fff8e8");
  stroke("#6c8c63");
  strokeWeight(3);
  rect(105, 100, 390, 190, 12);

  //menu text title
  noStroke();
  fill("#4d6544");
  textAlign(CENTER);
  textSize(22);
  text("Growing My Own Garden", 300, 145);
  
  //menu text intro
  textSize(12);
  text("Every seed represents a quality", 300, 180);
  text("you want to grow within yourself.", 300, 200);
  text("Choose what matters to you!", 300, 220);

  //start button background
  fill("#8caf78");
  rect(230, 245, 140, 30, 6);
  
  //start button text
  fill("white");
  textSize(14);
  text("START", 300, 265);
}

//garden info
//what displayed during game
function gardenInformation() {
  let finished = 0;

  for (let i = 0; i < beds.length; i++) {
    if (beds[i].stage == 3) {
      finished++;
    }
  } //if not complete then display the menu/info

  //top information
  noStroke();
  fill("#fff8e8");
  rect(8, 8, 140, 30, 5);
  rect(480, 8, 110, 30, 5);

  //right flower display (interactive)
  fill("#4d6544");
  textSize(11);
  textAlign(LEFT);
  text("Growing My Garden", 21, 27);
  text("Flowers: " + finished + "/5", 493, 27);

  //interaction instructions
  //if player close enough to planting spot, display menu
  if (!menuOpen) {
    for (let i = 0; i < beds.length; i++) {
      let bed = beds[i];

      if (bed.stage < 3 &&
          dist(player.x, player.y, bed.x, bed.y) < 65) {

        fill("#fff8e8");
        stroke("#6c8c63");
        strokeWeight(1);
        rect(bed.x - 45, bed.y - 47, 90, 21, 4);

        noStroke();
        fill("#4d6544");
        textAlign(CENTER);
        textSize(10);
        text("Click to use", bed.x, bed.y - 33);
      }
    }
  }
}

//finished garden - final screen/menu
function ending() {
  for (let i = 0; i < beds.length; i++) {
    beds[i].show();
  }

  player.show();

  //menu background
  fill("#fff8e8");
  stroke("#6c8c63");
  strokeWeight(3);
  rect(100, 55, 400, 290, 12);

  //menu title
  noStroke();
  fill("#4d6544");
  textAlign(CENTER);
  textSize(23);
  text("Your Garden", 300, 100);

  //menu subtitle
  textSize(12);
  text("You chose to grow:", 300, 130);

  //shows the flowers you picked
  for (let i = 0; i < beds.length; i++) {
    fill(flowerColors[beds[i].trait]);
    circle(205, 155 + i * 26, 13);

    fill("#4d6544");
    textAlign(LEFT);
    textSize(13);
    text(traits[beds[i].trait], 225, 160 + i * 26);
  }

  //subtitle 
  textAlign(CENTER);
  textSize(11);
  text("Every garden grows differently.", 290, 303);

  //button play again (text and background)
  fill("#8caf78");
  rect(230, 315, 140, 25, 5);
  fill("white");
  textSize(12);
  text("PLAY AGAIN", 300, 332);
}

//oppr.org/s/f4OdTLml - class lecture/ office hours
//garden bed class
class GardenBed {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.stage = 0;
    this.trait = -1;
    this.waterTime = 0;
  }

  show() {
    //soil piece
    noStroke();
    fill("#a77851");
    rect(this.x - 17, this.y - 11, 34, 22, 4);

    fill("#c39565");
    rect(this.x - 14, this.y - 8, 28, 16, 3);

    //seed
    if (this.stage == 1) {
      fill("#654b37");
      circle(this.x, this.y, 7);
    }

    //sprout/plant growing
    if (this.stage == 2) {
      fill("#4f944e");
      rect(this.x - 2, this.y - 12, 4, 20);

      ellipse(this.x - 6, this.y - 10, 12, 7);
      ellipse(this.x + 6, this.y - 10, 12, 7);
    }

    //flower
    if (this.stage == 3) {
      fill("#4f944e");
      rect(this.x - 2, this.y - 15, 4, 23);

      fill(flowerColors[this.trait]);

      for (let a = 0; a < 360; a += 60) {
        let px = this.x + cos(radians(a)) * 9;
        let py = this.y - 16 + sin(radians(a)) * 9;
        circle(px, py, 12);
      }

      fill("#f7d76a");
      circle(this.x, this.y - 16, 10);
    }
  }

  plant(traitNumber) {
    if (this.stage == 0) {
      this.trait = traitNumber;
      this.stage = 1;
    }
  }

  water() {
    if (this.stage == 1) {
      this.stage = 2;
      this.waterTime = millis();
    }
  }

  grow() {
    if (this.stage == 2) {
      if (millis() - this.waterTime > 3500) {
        this.stage = 3;
      }
    }
  }
}

//interaction menu 

function drawMenu() {
  //main menu background
  fill("#fff8e8");
  stroke("#355b46");
  strokeWeight(3);
  rect(165, 35, 270, 330, 12);

  //green background behind title
  noStroke();
  fill("#e0edc4");
  rect(205, 45, 190, 38, 12);

  //little decorative leaves at the top
  fill("#80b66a");
  ellipse(185, 58, 12, 7);
  ellipse(195, 50, 12, 7);
  ellipse(415, 58, 12, 7);
  ellipse(405, 50, 12, 7);

  //menu title
  noStroke();
  fill("#4d6544");
  textAlign(CENTER);
  textSize(18);
  text("Garden Bed", 300, 70);

  let bed = beds[selectedBed];

  if (bed.stage == 0) {
    textSize(12);
    text("Choose a seed:", 300, 100);

    for (let i = 0; i < traits.length; i++) {
      let y = 105 + i * 27;

      fill("#e4edda");
      rect(195, y, 210, 23, 6);

      fill(flowerColors[i]);
      circle(210, y + 11, 12);

      fill("#4d6544");
      textAlign(LEFT);
      textSize(12);
      text(traits[i], 225, y + 16);
    }
  }

  if (bed.stage == 1) {
    //little flower illustration
    drawMenuFlower(300, 115, flowerColors[bed.trait]);

    //text background
    noStroke();
    fill("#e0edc4");
    rect(205, 145, 190, 28, 12);

    fill("#4d6544");
    textAlign(CENTER);
    textSize(13);
    text("You planted " + traits[bed.trait], 300, 163);

    //water button shadow
    fill("#679fca");
    rect(225, 215, 160, 45, 6);

    //water button
    fill("#a5c9e8");
    rect(220, 210, 160, 45, 6);

    fill("#35556b");
    textSize(15);
    text("WATER SEED", 300, 238);
  }

  if (bed.stage == 2) {
    //little flower illustration
    drawMenuFlower(300, 115, flowerColors[bed.trait]);

    textAlign(CENTER);
    fill("#4d6544");
    textSize(14);
    text("Your plant is growing!", 300, 150);
    textSize(12);
    text("Give it a few seconds.", 300, 180);
  }

  //decorative flowers at bottom corners
  drawMenuFlower(185, 325, "#f4a6b8");
  drawMenuFlower(202, 337, "#ffffff");
  drawMenuFlower(415, 325, "#f4a6b8");
  drawMenuFlower(398, 337, "#ffffff");

  //close button
  noStroke();
  fill("#c98f94");
  rect(245, 330, 110, 24, 4);

  fill("#d6a6a6");
  rect(247, 330, 106, 21, 4);

  fill("white");
  //text close button
  textAlign(CENTER);
  textSize(12);
  text("CLOSE", 300, 346);
}


//small decorative flower
function drawMenuFlower(x, y, flowerColor) {
  push();

  //stem
  stroke("#548e56");
  strokeWeight(2);
  line(x, y + 3, x, y + 12);

  //leaves
  noStroke();
  fill("#70ae63");
  ellipse(x - 5, y + 8, 9, 5);
  ellipse(x + 5, y + 9, 9, 5);

  //flower petals
  fill(flowerColor);
  circle(x, y - 7, 10);
  circle(x + 7, y, 10);
  circle(x, y + 7, 10);
  circle(x - 7, y, 10);

  //flower center
  fill("#f5d66f");
  circle(x, y, 8);

  pop();
}


//mouse interaction
function mousePressed() {
  //start
  //if pressed in this area then start
  //oppr.org/s/f4OdTLml - lecture
  if (scene == 0) {
  if (mouseX > 230 && mouseX < 370 &&
      mouseY > 245 && mouseY < 275) {
	  
    playClick(); //click sound
    scene = 1;

    //start background music only once
    if (!sound.isPlaying()) {
      sound.setVolume(0.3);
      sound.loop();
    }
  }
  return;
}

  //replay
  //if pressed in this area then replay
  //oppr.org/s/f4OdTLml - lecture 
  if (scene == 2) {
    if (mouseX > 230 && mouseX < 370 &&
        mouseY > 315 && mouseY < 340) {
		playClick(); //click sound
      resetGame();
    }
    return;
  }

  if (scene == 1) {
    if (menuOpen) {
      let bed = beds[selectedBed];

      //close
		//if pressed in this area then close menu
		//oppr.org/s/f4OdTLml - lecture 
      if (mouseX > 245 && mouseX < 355 &&
          mouseY > 330 && mouseY < 354) {
		  playClick(); //click sound
        menuOpen = false; //close menu when click button
        return;
      }

      //plant seed
		//if pressed in this area then plant seed
		//oppr.org/s/f4OdTLml - lecture 
      if (bed.stage == 0) {
        for (let i = 0; i < traits.length; i++) {
          let y = 105 + i * 27;

          if (mouseX > 195 && mouseX < 405 &&
              mouseY > y && mouseY < y + 23) {
            bed.plant(i);
			   playClick(); //click sound
            menuOpen = false; ////close menu when click button
            return;
          }
        }
      }

      //water seed
		//if pressed in this area then water seed
		//oppr.org/s/f4OdTLml - lecture 
	if (bed.stage == 1) {
	  if (mouseX > 220 && mouseX < 380 &&
	      mouseY > 210 && mouseY < 255) {
	
	    bed.water();
	
	    //play water sound when clicked
	   waterSound.play();
	    menuOpen = false; //close menu when click button
	    return;
	  }
	}

      return;
    }

    //open garden bed menu
	 //https://p5js.org/reference/p5/dist/
    for (let i = 0; i < beds.length; i++) {
      let bed = beds[i];

      let playerDistance = dist(
        player.x, player.y, bed.x, bed.y
      );

      let mouseDistance = dist(
        mouseX, mouseY, bed.x, bed.y
      );

      if (playerDistance < 65 &&
          mouseDistance < 35 &&
          bed.stage < 3) {
        selectedBed = i;
		  playClick(); //click sound
        menuOpen = true;
        return;
      }
    }
  }
}

//reset the game
function resetGame() {
  scene = 0;
  menuOpen = false;
  selectedBed = -1;

  //keep original player starting position
  player = new Player(20, 200);

  //use original planting spot positions
  beds = [];

  //redo gardenbeds
  for (let i = 0; i < plantingSpots.length; i++) {
    beds.push(
      new GardenBed(
        plantingSpots[i].x,
        plantingSpots[i].y
      )
    );
  }
}
window.addEventListener("keydown", function(event) {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {
        event.preventDefault();
    }
});