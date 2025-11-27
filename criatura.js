// ==================== VARIABLES PRINCIPALS ====================
let x, y, vx, vy;
let forma = 0;
let midaBase = 90;
let angle = 0;
let paleta = { base: null, accent: null, glow: null };
let portalX, portalY, portalR;
let brisa = []; // elements decoratius del fons
// ==================== SETUP ====================
function setup() {
 createCanvas(windowWidth, windowHeight * 0.75);
 frameRate(60);
 x = width * 0.25;
 y = height * 0.5;
 vx = 4;
 vy = 3;
 paleta.base = color(80, 160, 120);
 paleta.accent = color(200, 180, 120);
 paleta.glow = color(120, 255, 180);
 portalX = width * 0.7;
 portalY = height * 0.5;
 portalR = 250;
 // Elements del fons
 for (let i = 0; i < 100; i++) {
 brisa.push({
 x: random(width),
 y: random(height),
 v: random(0.2, 0.6),
 a: random(40, 90)
 });
 }
}
// ==================== DRAW ====================
function draw() {
 dibuixarFons();
 x += vx;
 y += vy;
 angle += 0.02;
 // Rebots
 if (x < midaBase/2 || x > width - midaBase/2) {
 vx *= -1;
 mutarCriatura();
 }
 if (y < midaBase/2 || y > height - midaBase/2) {
 vy *= -1;
 mutarCriatura();
 }
 // Interacció amb el portal recte
 if (
 x > portalX - portalR/2 &&
 x < portalX + portalR/2 &&
 y > portalY - portalR*0.7/2 &&
 y < portalY + portalR*0.7/2
 ) {
 vx *= -1.2;
 vy *= -1.2;
 forma = (forma + 1) % 3;
 mutarCriatura();
 }
 dibuixarPortalRecte();
 dibuixarCriatura();
}
// ==================== FONS ====================
function dibuixarFons() {
 background(25, 35, 30);
 noStroke();
 for (let b of brisa) {
 b.x -= b.v;
 if (b.x < -10) {
 b.x = width + 10;
 b.y = random(height);
 }
 fill(90, 140, 110, b.a);
 rect(b.x, b.y, 12, 3, 2);
 }
}
// ==================== PORTAL RECTE ====================
function dibuixarPortalRecte() {
 push();
 translate(portalX, portalY);
 rectMode(CENTER);
 // Marc exterior de pedra
 stroke(100, 90, 70);
 strokeWeight(14);
 noFill();
 rect(0, 0, portalR, portalR * 0.7);
 // Marc interior
 stroke(200, 190, 130);
 strokeWeight(4);
 rect(0, 0, portalR * 0.7, portalR * 0.45);
 // Runes rectes
 stroke(170, 150, 100);
 strokeWeight(3);
 for (let i = -3; i <= 3; i++) {
 // Lateral esquerre
 line(-portalR * 0.48, i * 30, -portalR * 0.42, i * 30);
 // Lateral dret
 line(portalR * 0.48, i * 30, portalR * 0.42, i * 30);
 }
 // Llum interior rectangular
 noStroke();
 fill(160, 220, 170, 120);
 rect(0, 0, portalR * 0.45, portalR * 0.3);
 pop();
}
// ==================== CRIATURA ====================
function dibuixarCriatura() {
 push();
 translate(x, y);
 noStroke();
 // Antenes
 fill(paleta.accent);
 for (let i = -2; i <= 2; i++) {
 let wiggle = sin(angle * 4 + i) * 10;
 rect(i * 16, -midaBase*0.5 + wiggle, 6, 30, 4);
 }
 // FORMES CANVIANTS
 if (forma === 0) {
 // Forma gota orgànica
 fill(paleta.base);
 beginShape();
 for (let a = 0; a < TWO_PI; a += 0.12) {
 let r = midaBase * 0.45 + sin(a * 4 + angle * 2) * 10;
 vertex(cos(a)*r, sin(a)*r*1.2);
 }
 endShape(CLOSE);
 fill(255);
 ellipse(0, -10, midaBase * 0.28);
 }
 else if (forma === 1) {
 // Forma més segmentada
 fill(paleta.glow);
 rect(0, -20, midaBase*0.7, midaBase*0.4, 10);
 fill(paleta.base);
 rect(0, 20, midaBase*0.9, midaBase*0.5, 10);
 fill(255);
 ellipse(0, -30, 22);
 }
 else {
 // Troncal / arrelada
 fill(paleta.base);
 rect(0, 0, midaBase*1.0, midaBase*0.7, 12);
 fill(paleta.accent);
 for (let i = -3; i <= 3; i++) {
 rect(i * 20, midaBase * 0.1 + sin(angle * 5 + i)*12, 12, 35, 5);
 }
 fill(255);
 ellipse(0, -25, 18);
 }
 pop();
}
// ==================== MUTACIÓ ====================
function mutarCriatura() {
 midaBase = random(80, 130);
 paleta.base = color(
 random(60, 130),
 random(150, 220),
 random(100, 160)
 );
 paleta.accent = color(
 random(180, 220),
 random(180, 230),
 random(120, 160)
 );
 paleta.glow = color(
 random(50, 130),
 random(210, 255),
 random(110, 170)
 );
}