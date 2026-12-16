let fundo;
let fundoImg;

let ladrao;
let ladraoImgDireita;
let ladraoImgEsquerda;
let ladraoImgFrente;
let ladraoImgCostas;
let ladraoDireitaAnim;
let ladraoEsquerdaAnim;
let ladraoFrenteAnim;
let ladraoCostasAnim;

let diamante;
let diamanteImg;

let laser1;
let laser2;
let laserImg;

let porta;
let portaImg;
let portaAnim;

let botaoRestart;
let diamanteColetado = false;
let venceu = false;
let gameOver = false;

let moving;
let direction = "costas";
let gameState = "start";

let justWon = false;

function preload (){
    fundoImg = loadImage("cenario.png");
    diamanteImg = loadImage("diamante.png");
    laserImg = loadImage("laser.png");
    portaImg = loadImage("porta1.png");
    portaAnim = loadAnimation("porta1.png", "porta2.png", "porta3.png", "porta4.png", "porta5.png");
    ladraoImgFrente = loadImage("ladrao.png");
    ladraoImgCostas = loadImage("ladraocostas1.png");
    ladraoImgDireita = loadImage("ladraodireita1.png");
    ladraoImgEsquerda = loadImage("ladraoesquerda1.png");
    ladraoDireitaAnim = loadAnimation("ladraodireita1.png", "ladraodireita2.png", "ladraodireita3.png");
    ladraoEsquerdaAnim = loadAnimation("ladraoesquerda1.png", "ladraoesquerda2.png", "ladraoesquerda3.png");
    ladraoFrenteAnim = loadAnimation("frente1.png", "frente2.png", "frente3.png");
    ladraoCostasAnim = loadAnimation("ladraocostas1.png", "ladraocostas2.png");


}

function setup (){
    createCanvas(400, 400);

    fundo = createSprite(200, 200);
    fundo.addImage("fundo", fundoImg);

    laser1 = createSprite(40, 290);
    laser1.addImage("laser", laserImg);
    laser2 = createSprite(360, 150);
    laser2.addImage("laser", laserImg);

    diamante = createSprite(358, 45);
    diamante.addImage("diamante", diamanteImg);

    porta = createSprite(359, 359);
    porta.addImage("fechada", portaImg);
    porta.addAnimation("abrindo", portaAnim);
    porta.changeImage("fechada");

    ladrao = createSprite(39, 350);
    ladrao.addImage("frente", ladraoImgFrente);
    ladrao.addImage("costas", ladraoImgCostas);
    ladrao.addImage("direita", ladraoImgDireita);
    ladrao.addImage("esquerda", ladraoImgEsquerda);
    ladrao.addAnimation("frenteAnim", ladraoFrenteAnim);
    ladrao.addAnimation("costasAnim", ladraoCostasAnim);
    ladrao.addAnimation("esquerdaAnim", ladraoEsquerdaAnim);
    ladrao.addAnimation("direitaAnim", ladraoDireitaAnim);
    ladrao.scale = 0.6


}

function draw (){
    background (0);

    moving = false;
    laser1.velocity.x = 0;
    laser2.velocity.x = 0;

    if(gameState === "play"){
        if(keyDown("w") || keyDown("UP_ARROW")){
            ladrao.y -= 5;
            ladrao.changeAnimation("costasAnim");
            moving = true;
            direction = "costas";
        }

        if(keyDown("a") || keyDown("LEFT_ARROW")){
            ladrao.x -= 5;
            ladrao.changeAnimation("esquerdaAnim");
            moving = true;
            direction = "esquerda";
        }

        if(keyDown("s") || keyDown(DOWN_ARROW)){
            ladrao.y += 5;
            ladrao.changeAnimation("frenteAnim");
            moving = true;
            direction = "frente";
        }

        if(keyDown("d") || keyDown(RIGHT_ARROW)){
            ladrao.x += 5;
            ladrao.changeAnimation("direitaAnim");
            moving = true;
            direction = "direita";
        }

        if(!moving){
            if(direction === "frente"){
                ladrao.changeImage("frente");
            }
            if(direction === "costas"){
                ladrao.changeImage("costas");
            }
            if(direction === "direita"){
                ladrao.changeImage("direita");
            }
            if(direction === "esquerda"){
                ladrao.changeImage("esquerda");
            }

        }
        laser1.velocity.x = 5;
        laser2.velocity.x = -6;

        if(laser1.x > width -20){
            laser1.x = 0;
        }

        if(laser2.x < -20){
            laser2.x = 400;
        }

        if(ladrao.isTouching(laser1) || ladrao.isTouching(laser2)){
            gameState = "end";
            ladrao.visible = false;
        }
    }

    drawSprites();

    if(gameState === "start"){
        textSize(20);
        stroke("#a1151c");
        fill("#ffffff");
        text("Pressione a barra de espaço para iniciar!", width/2 - 180, height/2);
    }

    if(gameState === "end"){
        textSize(20);
        textAlign(CENTER);
        stroke("#a1151c");
        fill("#ffffff");
        text("Você foi capturado!", width/2, height/2);
    }

    if(keyWentDown(" ") && (gameState === "end" || gameState === "win" && !justWon)){
        resetGame();
    }
}

function keyPressed(){
    if(key === " " && gameState === "start"){
        gameState = "play";
    }
}

function resetGame(){
    gameOver = false;
    gameState = "start";
    justWon = false;
    diamanteColetado = false;
    ladrao.x = 39;
    ladrao.y = 350;
    ladrao.changeImage("costas");
    laser1.x = 40;
    laser1.y = 290;
    laser2.x = 360;
    laser2.y = 150;
    laser1.velocity.x = 5;
    laser2.velocity.x = -6;
    ladrao.visible = true;
    diamante.visible = true;
    porta.changeAnimation("fechada");
}