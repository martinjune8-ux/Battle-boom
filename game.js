const config = {
type: Phaser.AUTO,
width: 960,
height: 540,
parent: 'game-container',
physics: { default: 'arcade', arcade: { gravity: { y: 1000 }, debug: false } },
scene: {
preload: function() {
  this.load.spritesheet('player','assets/player.png',{frameWidth:32,frameHeight:32});
  this.load.spritesheet('enemy1','assets/enemy1.png',{frameWidth:32,frameHeight:32});
  this.load.spritesheet('enemy2','assets/enemy2.png',{frameWidth:32,frameHeight:32});
  this.load.image('ground','assets/ground.png');
},
create: function() {
  const scene = this;
  // Player
  scene.player = this.physics.add.sprite(100,400,'player');
  scene.player.setCollideWorldBounds(true);
  // Ground
  scene.grounds = this.physics.add.staticGroup();
  scene.grounds.create(480,520,'ground').setScale(3,1).refreshBody();
  scene.physics.add.collider(scene.player, scene.grounds);
  // Enemies
  scene.enemies = this.physics.add.group();
  for(let i=0;i<3;i++) scene.enemies.create(600+i*100,400,'enemy1');
  for(let i=0;i<2;i++) scene.enemies.create(800+i*120,400,'enemy2');
  scene.physics.add.collider(scene.enemies,scene.grounds);
  scene.physics.add.collider(scene.player,scene.enemies,function(p,e){console.log('Player hit!');});
},
update: function() {
  const cursors = this.input.keyboard.createCursorKeys();
  if(cursors.left.isDown){ this.player.setVelocityX(-160); }
  else if(cursors.right.isDown){ this.player.setVelocityX(160); }
  else{ this.player.setVelocityX(0); }
  if(cursors.up.isDown && this.player.body.touching.down){ this.player.setVelocityY(-500); }
}
}};
const game = new Phaser.Game(config);
