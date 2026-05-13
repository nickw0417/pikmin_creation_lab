//note: use ctrl/Cmd + t to auto format your code (indentations)

var img;
//var img2;
//var img3;
var initials ='nw'; // your initials
var choice = '1'; // starting choice, so it is not empty
var screenbg = 250; // off white background
var lastscreenshot=61; // last screenshot never taken

let button; //https://p5js.org/reference/p5/createButton/

function preload() {
  // preload() runs once, it may make you wait
  //  img = loadImage('cat.png');  // cat.jpg needs to be next to this .js file
  // you can link to an image on your github account
  img = loadImage('https://nickw0417.github.io/images/red_pikmin.png');
  img2 = loadImage('https://nickw0417.github.io/images/bulbmin.png');
  img3 = loadImage('https://nickw0417.github.io/images/yellow_pikmin.png');
  img4 = loadImage('https://nickw0417.github.io/images/ghost_pikmin.png');
  img5 = loadImage('https://nickw0417.github.io/images/ice_pikmin.png');
  img6 = loadImage('https://nickw0417.github.io/images/blue_pikmin.png');
  img7 = loadImage('https://nickw0417.github.io/images/purple_pikmin.png');
  img8 = loadImage('https://nickw0417.github.io/images/pink_pikman.png');
  img9 = loadImage('https://nickw0417.github.io/images/rock_pikmin.png');
  img10 = loadImage('https://nickw0417.github.io/images/white_pikmin.png');
  //  img2 = loadImage('https://arao-sjsu.github.io/images/round.png');
  //  img3 = loadImage('https://veryprofessional3d.github.io/images/rainbow.gif');
}

function setup() {
  createCanvas(600, 600);  // canvas size
  background(screenbg);   // use our background screen color

  button = createButton('GET THAT OUTTA HERE');
  button.position(500, 645);
  //call clear_print() when the button is pressed
  button.mousePressed(clear_print);

  button = createButton('you like it, save it');
  button.position(500, 620);
  //call clear_print() when the button is pressed
  button.mousePressed(saveme);
  
  button = createButton('HELP ME');
  button.position(500, 670);
  //call clear_print() when the button is pressed
  button.mousePressed(helpText);
  
  //want to style your buttons?? https://editor.p5js.org/msboyles/sketches/Vdfl8pLCB_
  //use css - https://editor.p5js.org/kjhollen/sketches/58WL8zYu1
  
  helpText();
  
  
}

function draw() {


  if (mouseIsPressed) {
    newkeyChoice(choice);  // if the mouse is pressed call newkeyChoice
  }
}
function keyPressed() { //https://p5js.org/reference/p5/keyPressed/
  if (key === 'x' || key === 'X') {
    clear_print();
  } else if (key === 'p' || key === 'P') {
    saveme();
  } else {
    choice = key;
  }
}
function newkeyChoice(toolChoice) { //toolchoice is the key that was pressed
  // the key mapping if statements that you can change to do anything you want.
  // just make sure each key option has the a stroke or fill and then what type of
  // graphic functionx

  if (toolChoice == '1' ) {  // first tool

image(img, mouseX, mouseY, mouseX/10, mouseX/16);

  } else if (toolChoice == '2') { // second tool

image(img2, mouseX, mouseY, mouseX/10, mouseX/16);
  } else if (toolChoice == '3') { // third tool

image(img3, mouseX, mouseY, mouseX/10, mouseX/16);
  } else if (toolChoice == '4') {

image(img4, mouseX, mouseY, mouseX/10, mouseX/16);
  } else if (toolChoice == '5') { // this tool calls a function

image(img5, mouseX, mouseY, mouseX/10, mouseX/16);
  } else if (toolChoice == '6') {

image(img6, mouseX, mouseY, mouseX/10, mouseX/16);
  } else if (toolChoice == '7') {

image(img7, mouseX, mouseY, mouseX/10, mouseX/16);
  } else if (toolChoice == '8') {

image(img8, mouseX, mouseY, mouseX/10, mouseX/16);
  } else if (toolChoice == '9') {

image(img9, mouseX, mouseY, mouseX/10, mouseX/16);
  } else if (toolChoice == '0') {

image(img10, mouseX, mouseY, mouseX/10, mouseX/16);

  } else if (toolChoice == '1') { // g places the image we pre-loaded


  } //else if (toolChoice == 'x' || key == 'X') {

  //clearflag = 1;

  //} 
  else if (toolChoice == 'p' || toolChoice == 'P') {

    saveme();  // call saveme which saves an image of the screen
  }

  function testbox(r, g, b) {
    // this is a test function that will show you how you can put your own functions into the sketch
    x = mouseX;
    y = mouseY;
    fill(r, g, b);
    rect(x-50, y-50, 100, 100);
  }
}

function clear_print() {
  // clears the screen by resetting the background
  background(screenbg); // set the screen back to the background color
}

function saveme() {
  //this will save the name as the intials, date, time and a millis counting number.
  // it will always be larger in value then the last one.
  filename=initials+day() + hour() + minute() +second();
  if (second()!=lastscreenshot) { // don't take a screenshot if you just took one
    saveCanvas(filename, 'jpg');
    key="";
  }
  lastscreenshot=second(); // set this to the current second so no more than one per second
}



function helpText(){
  fill("black");
  strokeWeight(0.2);
  textSize(15);
  text('press keys from 1 - 0 for different friends', 60, 30);
  text('use buttons to save or clear canvas, or press x or p', 60, 45);
  text('pikmin', 60, 60);
  
}
