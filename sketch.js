// const MAX_CANVAS = 550;
const MAX_CASILLAS = 70;
const epsilon = 0.5;
const snake_long = 20; // longitud
const slope = 0.04;    // inclinación de la curva

let rejilla = [];
let celda_w;

let cabeza, cola;

let snake = [];

let mx, my; // Punto medio (centro de la curva)
let dx, dy; // Dirección de cabeza a cola
let d, r;   // Distancia y radio
let nx, ny; // Dirección normalizada
let px, py; // Perpendicular normalizada
let angle;  // Posición en la curva

let t = 0;


function setup() {
  createCanvas(windowWidth, windowHeight); 
  // createCanvas(MAX_CANVAS, MAX_CANVAS);
  angleMode(DEGREES);     // ángulos en grados
  frameRate(30);          // Frames Per Second
 
  celda_w = width/MAX_CASILLAS;
  
  // snake_long = 30; // longitud
  // snake_long = floor(MAX_CASILLAS/2); // longitud
  // if (snake_long < 3) snake_long = 3;
  
  rejilla_init();
  snake_init();

  // traza inicio
  print("snake[0] =", snake[0].x, snake[0].y, " >>> snake[snake_long-1] =", snake[snake_long-1].x, snake[snake_long-1].y);
  print("snake[1] =", snake[1].x, snake[1].y, " >>> snake[snake_long-2] =", snake[snake_long-2].x, snake[snake_long-2].y);  
  print("=======================");

}

function draw() {
  background(220);
  
  dibujar_rejilla();
  dibujar_snake();
  mover_snake();

//  volcar_snake();
}

/*
 *  Funciones
 */

function rejilla_init(){
  for (let i=0; i<MAX_CASILLAS; i++){
    rejilla[i] = [];
    for (let j=0; j<MAX_CASILLAS; j++){
      rejilla[i][j] = new Casilla(i, j, celda_w, 128, 128, 128);
    }
  }
}

function dibujar_rejilla(){
  push();
  noStroke();
  for (let i=0; i<MAX_CASILLAS; i++){
    for (let j=0; j<MAX_CASILLAS; j++){
      rejilla[i][j].display();
    }
  }  
  pop();
}


function snake_init(){
//  let c = floor(MAX_CASILLAS/2);   // punto de comienzo
  let c = floor(random(MAX_CASILLAS/4)) + floor(MAX_CASILLAS/4);  // punto de comienzo
  let xdir = floor(random(3)) - 1;    // rango: {-1, 0. 1}
  let ydir = floor(random(3)) - 1;    // rango: {-1, 0. 1}
  for (let i=0; i<snake_long; i++) {
      snake[i] = new Casilla(c+(i*xdir), c+(i*ydir), celda_w, 0, 255-(i*5), 0);  // oscureciendo verde
      // snake[i] = new Casilla(c, c+i, celda_w, 255-(i*5), 255-(i*5), 0);
      // snake[i] = new Casilla(c, c+i, celda_w, 255-(i*15), 255-(i*15), 0);
  }
  snake[0].r = 255;             // cabeza roja
  snake[0].g = 0;
  snake[0].b = 0;
  
  snake[snake_long-1].r = 0;    // cola azul
  snake[snake_long-1].g = 0;
  snake[snake_long-1].b = 255;
 
  cabeza = new Casilla(snake[0].x, snake[0].y, celda_w, 0, 0, 255);  
  cola = new Casilla(snake[snake_long-1].x, snake[snake_long-1].y, celda_w, 0, 0, 255);  

  
}

function mover_snake(){

  
  ///////// Cabeza y cola
  
  cabeza.x = snake[0].x;
  cabeza.y = snake[0].y;
  cola.x = snake[snake_long-1].x;
  cola.y = snake[snake_long-1].y;

  ///////// Avanzar cuerpo
  for (let i=snake_long-1; i>0; i--){
    snake[i].x = snake[i-1].x;
    snake[i].y = snake[i-1].y;
  }
  
//  if ((snake[0].x == cola.x) && (snake[0].y == cola.y)){
  if (abs(snake[0].x - cola.x) <= epsilon && abs(snake[0].y - cola.y) <= epsilon) {  
    print("Cazado en (", snake[0].x, snake[0].y, ")");
    circulico(snake[0].x*snake[0].w + snake[0].w/2, 
              snake[0].y*snake[0].w + snake[0].w/2, 
              1, 
              MAX_CASILLAS);
    noLoop();
  }
 
  ////////// Nueva cabeza

 // Solución segunda: Trayectoria curva

  // traza 1
  print("snake[0] =", snake[0].x, snake[0].y, " >>> snake[snake_long-1] =", snake[snake_long-1].x, snake[snake_long-1].y);
  print("snake[1] =", snake[1].x, snake[1].y, " >>> snake[snake_long-2] =", snake[snake_long-2].x, snake[snake_long-2].y); 
  print("  cabeza =", snake[0].x, snake[0].y, " >>>                cola =", cola.x, cola.y);


  // Punto medio (centro de la curva)
  mx = (cabeza.x + cola.x) / 2;
  my = (cabeza.y + cola.y) / 2;
  
  // Dirección de cabeza a cola
  dx = cola.x - cabeza.x;
  dy = cola.y - cabeza.y;
  
  // Distancia y radio
  d = sqrt(dx*dx + dy*dy);
  r = d / 2;
  
  // Vectores normalizados
  nx = dx / d;  // Dirección normalizada
  ny = dy / d;
  px = -dy / d; // Perpendicular normalizada
  py = dx / d;
  
  // Posición en la curva
  angle = map(slope, 0, 1, 180, 0);
  snake[0].x = (mx + px * r * sin(angle) + nx * r * cos(angle));
  snake[0].y = (my + py * r * sin(angle) + ny * r * cos(angle));


/*  
// Solución original: Línea recta
  if (abs(snake[0].x - cola.x) > abs(snake[0].y - cola.y)){     // Prioriza el eje con mayor distancia
    if (snake[0].x < cola.x)          snake[0].x++;
      else if (snake[0].x > cola.x)   snake[0].x--;
  } else {
      if (snake[0].y < cola.y)        snake[0].y++;
        else if (snake[0].y > cola.y) snake[0].y--;
    }
*/



  t += 0.01;
  if (t > 1) t = 0;

  // traza 2
  print("mx, my =", mx, my," | dx, dy =", dx, dy, " | d =", d, " | r =", r);
  print("nx, ny =", nx, ny," | px, py =", px, py, " | angle =", angle);
  print("  cabeza =", snake[0].x, snake[0].y, " >>>                cola =", cola.x, cola.y);
  print("snake[0] =", snake[0].x, snake[0].y, " >>> snake[snake_long-1] =", snake[snake_long-1].x, snake[snake_long-1].y);
  print("- - - \n");
 
}

function dibujar_snake() {  
//   for (let i=0; i<snake_long; i++){
  for (let i=snake_long-1; i>=0; i--){
    snake[i].display();
  }  
}

function volcar_snake(){
  // print(snake);
  for (let i=0; i<snake_long; i++) {
    print("i =", i, snake[i]);
    print("snake[",i,"].x =", snake[i].x, "-- snake[",i,"].y =", snake[i].y);
  }
  // print(snake);
}


function circulico(x, y, d_ini, d_end) {
  noFill();   
  stroke(255, 255, 0, 50);   // amarillo con alpha 50 (0-255)
  for (let d = d_ini; d <= d_end; d++) {
    circle(x, y, d);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}