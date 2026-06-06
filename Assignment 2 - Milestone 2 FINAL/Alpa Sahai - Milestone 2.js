"use strict";

//Constants for the multi-screens
const INTRO = 0;
const MENU = 1;
const MAIN_GAME = 2;
const HARD_GAME = 3;
const LEADERBOARD = 4;

let GAME_STATE = INTRO; //Must be variable as we are changing it

//Variables for Main Game
let player;
let temp_player;

//Variables for Easy Level
let enemy_1;
let enemy_1Group;
let max_enemies1 = 2;

//Variables for Hard Level
let enemy_2;
let enemy_2Group;
let max_enemies2 = 3;

let bullet_1; //Bullets for the player
let bullet_1Group;

let bullet_2; //Bullets for the enemies
let bullet_2Group;

//Background Image
let maingame_bg;

//Variables for the introduction
let intro_video;
let started = false;

let galactica_music;

//Variables for Main Menu
let easy_button;
let hard_button;

//Variables for Leaderboard
let leaderboard;
let return_button;

function preload() {
	player = loadImage("./images/player.png"); //Reference to phobi (OpenGameArt.org)
	
	//Easy Level Preloads
	enemy_1 = loadImage("./images/enemy1.png"); //Reference to phobi (OpenGameArt.org)
	enemy_2 = loadImage("./images/enemy2.png"); //Reference to phobi (OpenGameArt.org)
	
	bullet_1 = loadImage("./images/bullet1.png"); //Reference to phobi (OpenGameArt.org)
	bullet_2 = loadImage("./images/bullet2.png"); //Reference to phobi (OpenGameArt.org)
	
	maingame_bg = loadImage("./images/maingame_bg.jpg"); //Reference to collaborapix (Vecteezy.com)
	galactica_music = loadSound("./images/galactica_music.mp3"); //Refernce to Le Monde du Greek (https://www.youtube.com/watch?v=vzyHxYxc-Mo)
	
	leaderboard = loadJSON("leaderboard.json");
}

function setup() { 
	createCanvas(800, 800);
	
	//Intro video
    intro_video = createVideo("./images/introvideo.mp4"); //Reference to Mickey Mouse (https://www.youtube.com/watch?v=8hrd767Xzfk)
    
	//This hides the controls of the video
    intro_video.hide();
	
	//EASY LEVEL CODE
	//Spawn player at starting position
	temp_player = makePlayer(width/2, (5*height)/6);
	
	//Creating the enemies (Easy)
	enemy_1Group = new Group();
	
	//Creating the enemies (Hard)
	enemy_2Group = new Group();
	
	//Creating the player's bullets Group
	bullet_1Group = new Group();
	//For the overlap over the bullets and the overlap between the bullets and player
	bullet_1Group.overlaps(bullet_1Group);
	temp_player.overlaps(bullet_1Group);
	enemy_1Group.overlaps(bullet_1Group);
	
	//Creating the enemy's (1) bullets Group
	bullet_2Group = new Group();
	//For the overlap over the enemy bullets and the overlap between the bullets and enemy
	bullet_2Group.overlaps(bullet_2Group);
	enemy_1Group.overlaps(bullet_2Group);
	
	bullet_1Group.overlaps(bullet_2Group);
	temp_player.overlaps(bullet_2Group);
	
	//Overlapping for enemy_2Group
	enemy_2Group.overlaps(bullet_1Group);
	enemy_2Group.overlaps(bullet_2Group);
	
	//Coding for the buttons
	//Styling for the easy button
	easy_button = createButton("Easy");
	easy_button.position(100, 500);
	easy_button.style('background-color', 'white');
	easy_button.style('padding', '40px 80px');
	easy_button.style('font-size', '25px');
	easy_button.mouseClicked(easy_buttonClicked);
	easy_button.hide();
	
	//Styling for the hard button
	hard_button = createButton("Hard");
	hard_button.position(500, 500);
	hard_button.style('background-color', 'white');
	hard_button.style('padding', '40px 80px');
	hard_button.style('font-size', '25px');
	hard_button.mouseClicked(hard_buttonClicked);
	hard_button.hide();
	
	//Styling for the return button
	return_button = createButton("Main Menu");
	return_button.position(550, 700);
	return_button.style('background-color', 'white');
	return_button.style('padding', '20px 40px');
	return_button.style('font-size', '25px');
	return_button.mouseClicked(return_buttonClicked);
	return_button.hide();
}

function draw(){
	background(0);
	
	//Allowing multi-screens to change
	if(GAME_STATE == INTRO){
		fill(255);
		textStyle(ITALIC);
		text("Click screen to begin the game", 350, 400);
		
		//Plays video once mouse has been pressed
		if (started) {
        	image(intro_video, 0, 0, width, height);
			galactica_music.setVolume(0.1);
			galactica_music.play();
    	}
		//This helps us to compare the time of the video to the full length of the video - helps to chnage to next screen when video is completed.
		if (started && intro_video.time() >= intro_video.duration()) {
			galactica_music.stop();
        	GAME_STATE = MENU; 
    	}
	}
	else if (GAME_STATE == MENU){
		//Code for the main menu
		image(maingame_bg, 0, 0, width, height, 0, 0, maingame_bg.width, maingame_bg.height, COVER);
		draw_Mainmenu();
		
		easy_button.show();
		hard_button.show();
	}
	else if (GAME_STATE == MAIN_GAME){
		//Back drop for main game
		image(maingame_bg, 0, 0, width, height, 0, 0, maingame_bg.width, maingame_bg.height, COVER);
		
		player_Movement();
	 	player_Bullets();
		enemy1_Movement();
		enemy1_Bullets();
	}
	else if (GAME_STATE == HARD_GAME){
		//Back drop for main game
		image(maingame_bg, 0, 0, width, height, 0, 0, maingame_bg.width, maingame_bg.height, COVER);
		
		player_Movement();
	 	player_Bullets();
		enemy2_Movement();
		enemy2_Bullets();

	}
	else if (GAME_STATE == LEADERBOARD){
		//Code for the leaderboard
		image(maingame_bg, 0, 0, width, height, 0, 0, maingame_bg.width, maingame_bg.height, COVER);
		draw_Leaderboard();
		
		//Allows to return to beginning
		return_button.show();
	}
	
}

//Functions

//Functions for Multi-Screens

//Introduction Video
function mousePressed() {	
	//When mouse pressed, the intro video begins
		if (!started) {
        intro_video.play();
        started = true;
    	}
}

//Main Menu
function draw_Mainmenu(){
	//Code for the main title page
	textSize(60);
	fill(255);
    textAlign(LEFT, CENTER);
	textStyle(BOLD);
    
	text("Battles of", 250, 80);
	textSize(180);
	text("Galactica", 40, 190);
	fill(101, 97, 154);
	text("Galactica", 38, 188);
	
	//Inspiration and Intructions 
	textSize(30);
	fill(255);
	textStyle(ITALIC);
	text("Inspired by Battlestar Galactica", 200, 280);
	
	textSize(20);
	text("Regardless of the level, task is to eliminate as many enemies as possible. Good luck, soldier", 20, 315);
	text("Use arrow keys for navigation and press ENTER for speed boost", 120, 335);
	
}

//Easy Level
function easy_buttonClicked(){
	GAME_STATE = MAIN_GAME;
	easy_button.hide();
	hard_button.hide();
}

//Hard Level
function hard_buttonClicked(){
	GAME_STATE = HARD_GAME;
	easy_button.hide();
	hard_button.hide();
}

//Leaderboard
function draw_Leaderboard(){
	//Styling of the Leaderboard Title
    textSize(50);
	fill(255);
    textAlign(LEFT, CENTER);
	textStyle(BOLD);
    
	text("~~ Leaderboard for Galactica ~~", 50, 50);
	fill(101, 97, 154);
	text("~~ Leaderboard for Galactica ~~", 49, 51);
    
	//Looping through the leaderboard's data
    for (let i = 0; i < leaderboard.leaderboard.length; i++) {
       //Retrieving data from the JSON file
       let data = leaderboard.leaderboard[i];
            
  		//Styling for the data
		textSize(30);
		fill(255);
		textStyle(ITALIC);
        text(`${data.name}: ${data.score}`, 300, 150 + i * 60);
     }
}

//Return to Main Menu Button
function return_buttonClicked(){
	GAME_STATE = MENU;
	return_button.hide();
}

//Functions for Sprites

//Creating the main player
function makePlayer(x, y){
	let temp_player = new Sprite(x, y);
	temp_player.img = player; 
	temp_player.collider = "dynamic"; //Allows for the motion of the player + useful for collisions 
	//temp_player.debug = true;
	temp_player.visible = false;
	
	return temp_player; 
}

//Creating the enemy_1 (Easy)
function makeEnemy_1(x, y){
	let temp_enemy1 = new Sprite(x, y);
	temp_enemy1.img = enemy_1;
	temp_enemy1.scale = 0.3;
	temp_enemy1.mass = 100000;
	temp_enemy1.collider = "dynamic"; 
	temp_enemy1.layer = 4;
	temp_enemy1.vel.y = 0.5; 
	
	return temp_enemy1; 
}

//Creating the enemy_2 (hard)
function makeEnemy_2(x, y){
	let temp_enemy2 = new Sprite(x, y);
	temp_enemy2.img = enemy_2;
	temp_enemy2.scale = 0.3;
	temp_enemy2.mass = 100000;
	temp_enemy2.collider = "dynamic"; 
	temp_enemy2.layer = 4;
	temp_enemy2.vel.y = 4;
	
	return temp_enemy2; 
}

//Creating the player's bullets
function makeBullet_1(x, y){
	let temp_bullet1 = new Sprite(x, y);
	temp_bullet1.img = bullet_1;
	temp_bullet1.scale = 2; 
	temp_bullet1.collider = "dynamic"; //Allows for the motion of the bullet + useful for collisions
	temp_bullet1.vel.y = -4;
	temp_bullet1.life = 120; //Makes the bullets disappear after a certain amount of  time
	//temp_bullet1.debug = true; 
	
	return temp_bullet1; 
}

function makeBullet_2(x, y){
	let temp_bullet2 = new Sprite(x, y);
	temp_bullet2.img = bullet_2;
	temp_bullet2.scale = 1; 
	temp_bullet2.collider = "dynamic"; //Allows for the motion of the bullet + useful for collisions
	temp_bullet2.vel.y = 4;
	temp_bullet2.layer = 2;
	temp_bullet2.life = 80; //Makes the bullets disappear after a certain amount of  time
	//temp_bullet2.debug = true; 
	
	return temp_bullet2; 
}

//Functions for Game
function player_Movement(){
	temp_player.visible = true;
	temp_player.speed = 2; //Preset speed - usually 2
	temp_player.direction = 90; //Preset direction
	
	//Controls for the player's motions
	//Up and Down for direction
	if(kb.pressing("arrowUp")){
		console.log('up');
		temp_player.vel.y =- 4;
	}
	if(kb.pressing("arrowDown")){
		console.log('down');
		temp_player.vel.y =+ 4;
	}
	
	//Changing the speed - works in bursts
	if(kb.pressing("enter")){
		console.log('enter');
		temp_player.speed += 8;
	}
	
	//Left and Right for direction
	if(kb.pressing("arrowLeft")){
		console.log('left');
		temp_player.vel.x =- 4;
	}
	else if(kb.pressing("arrowRight")){
		console.log('right');
		temp_player.vel.x =+ 4;
	}
	
	//If the player collides with the enemy_1, the screen reloads
	for(let i = 0; i < enemy_1Group.length; i++){
		if (temp_player.collides(enemy_1Group[i])){
			//window.location.reload();
			temp_player.remove();
			enemy_1Group.removeAll();
			GAME_STATE = LEADERBOARD;
		}
	}
	
	//If the player collides with the enemy_2, the screen reloads
	for(let i = 0; i < enemy_2Group.length; i++){
		if (temp_player.collides(enemy_2Group[i])){
			//window.location.reload();
			temp_player.remove();
			enemy_2Group.removeAll();
			GAME_STATE = LEADERBOARD;
		}
	}
}

function enemy1_Movement(){
 //Loop through all enemies
    for (let i = 0; i < enemy_1Group.length; i++) {
        enemy_1Group[i].rotation = 0; 

        //Checks if enemy has reached the bottom of the canvas
        if (enemy_1Group[i].y > height) {
            enemy_1Group[i].remove();
        }
    }

    //Check if the current number of enemies is less than the maximum
    if (enemy_1Group.length < max_enemies1) {
        //Calculate how many new enemies need to be spawned
        let enemy1_Count = max_enemies1 - enemy_1Group.length;
        
        //Spawns new enemies to maintain the number of enemies
        for (let i = 0; i < enemy1_Count; i++) {
			let enemy1_x1 = random(width/3);
			let enemy1_x2 = random(2*width/3);
			
			let new_enemy1 = makeEnemy_1(enemy1_x1, 0);
			let new_enemy2 = makeEnemy_1(enemy1_x2, 0);
			
			enemy_1Group.add(new_enemy1);
			enemy_1Group.add(new_enemy2);
        }
    }
}

function enemy2_Movement(){
	 //Loop through all enemies
    for (let i = 0; i < enemy_2Group.length; i++) {
        enemy_2Group[i].rotation = 0; 

        //Checks if enemy has reached the bottom of the canvas
        if (enemy_2Group[i].y > height) {
            enemy_2Group[i].remove();
        }
    }

    //Check if the current number of enemies is less than the maximum
    if (enemy_2Group.length < max_enemies2) {
        //Calculate how many new enemies need to be spawned
        let enemy2_Count = max_enemies2 - enemy_2Group.length;
        
        //Spawns new enemies to maintain the number of enemies
        for (let i = 0; i < enemy2_Count; i++) {
			let enemy2_x1 = random(width/6);
			let enemy2_x2 = random(width/3);
			let enemy2_x3 = random(width);
			
			let new_enemy1 = makeEnemy_2(enemy2_x1, 0);
			let new_enemy2 = makeEnemy_2(enemy2_x2, 0);
			let new_enemy3 = makeEnemy_2(enemy2_x3, 0);
			
			enemy_2Group.add(new_enemy1);
			enemy_2Group.add(new_enemy2);
			enemy_2Group.add(new_enemy3);
        }
    }
}
	
function player_Bullets(){
	//Creating bullets when space bar is pressed
	if (kb.pressing("space")){
		bullet_1Group.push(makeBullet_1(temp_player.x, temp_player.y));
	}
	
	//Shooting system for when bullets collide with enemies 1
	for(let i = 0; i < bullet_1Group.length; i++){
		for(let j = 0; j < enemy_1Group.length; j++){
			if (bullet_1Group[i].collides(enemy_1Group[j])){
				enemy_1Group[j].remove();
			}
		}
	}
	
	//Shooting system for when bullets collide with enemies 2
	for(let i = 0; i < bullet_1Group.length; i++){
		for(let j = 0; j < enemy_2Group.length; j++){
			if (bullet_1Group[i].collides(enemy_2Group[j])){
				enemy_2Group[j].remove();
			}
		}
	}
}

function enemy1_Bullets(){
	for(let i = 0; i < enemy_1Group.length; i++){
		
		//Calculates the probability of shooting at random
		let probability = random(1);
		let likelihood_bullet = 0.001;
		
		//Allows for the enemy bullets to be shot at random
		if(probability < likelihood_bullet){
			bullet_2Group.push(makeBullet_2(enemy_1Group[i].x, enemy_1Group[i].y));
		}
	}
	
	//Shooting system for when player collides with enemy bullets
	for(let i = 0; i < bullet_2Group.length; i++){
			if (bullet_2Group[i].collides(temp_player)){
				temp_player.remove();
				enemy_1Group.removeAll();
				//window.location.reload();
				GAME_STATE = LEADERBOARD;
			}
	}
}

function enemy2_Bullets(){
	for(let i = 0; i < enemy_2Group.length; i++){
		
		//Calculates the probability of shooting at random
		let probability = random(1);
		let likelihood_bullet = 0.01;
		
		//Allows for the enemy bullets to be shot at random
		if(probability < likelihood_bullet){
			bullet_2Group.push(makeBullet_2(enemy_2Group[i].x, enemy_2Group[i].y));
		}
	}
	
	//Shooting system for when player collides with enemy bullets
	for(let i = 0; i < bullet_2Group.length; i++){
			if (bullet_2Group[i].collides(temp_player)){
				temp_player.remove();
				enemy_2Group.removeAll();
				//window.location.reload();
				GAME_STATE = LEADERBOARD;
			}
	}
}
