let rockArray = {};
let flr = 0
let mapx = 0
let oldFlr = 0
let oldMapx = 0
let clicking = false
let clicked = true
let player;
let colDeb = 0;
let scene = "MAINGAME"
let foregroundColor = [0,0,0,0]

function setup() {
  createCanvas(600, 600);
  frameRate(60);
  // Help blind or low-vision users understand your sketch
  describe("If you can't see the sketch maybe don't try to play it");
  for(let n2 in librarian){
    truelibrary[n2] = structuredClone(stonelibrary[librarian[n2]])
    for(let u in truelibrary[n2]){
      for(let v in truelibrary[n2][u]){
        if(stonelibrary[librarian[n2]][u][v]==0){
          truelibrary[n2][u][v] = -1
          continue;
        }
        let n3 = 0
        if(stonelibrary[librarian[n2]][u][v]==1){
          let rand = floor(random(0,101))
          let floorT = (n2-(n2%10))/10
          if(odds[floorT][0]>=rand){
            n3 = 0
          }else if(odds[floorT][1]>=rand){
            n3 = 1
          }else if(odds[floorT][2]>=rand){
            n3 = 2
          }else if(odds[floorT][3]>=rand){
            n3 = 3
          }else if(odds[floorT][4]>=rand){
            n3 = 4
          }
        }
        if(stonelibrary[librarian[n2]][u][v]==2){n3="W"}
        truelibrary[n2][u][v] = n3
      }
    }
  }
  print(truelibrary)
  rasterize(truelibrary[0])
  player = new playerIdea()
}

function draw() {
  background(50);
  if(oldFlr!=flr||oldMapx!=mapx){
    rasterize(truelibrary[mapx+flr*10])
  }
  oldFlr = flr;
  oldMapx = mapx;
  for(var n0 in rockArray){
    if(!rockArray[n0]){continue;}
    rockArray[n0].display()
    if(rockArray[n0].destroy){
      truelibrary[mapx+flr*10][rockArray[n0].y][rockArray[n0].x] = -1
      rockArray[n0] = null
    }
  }
  player.display()
  //interpret inputs
  if(kurrentKeys["d"] && player.velocity[0] < player.speed && player.bounced[0] <= 0){
    player.velocity[0]+=player.speed/10 + player.walkstop
  }
  if(kurrentKeys["a"] && player.velocity[0] > -player.speed && player.bounced[1] <= 0){
    player.velocity[0]-=player.speed/10 + player.walkstop
  }
  if(kurrentKeys["s"] && player.canJump == false){
    player.velocity[1]+=player.speed/20
  }
  if(kurrentKeys["w"] || kurrentKeys[" "]){
    player.jump()
  }
  if(kurrentKeys["e"] && dist(mouseX,mouseY,player.x,player.y)<=150){
    player.mine()
  }
  colDeb-=1
  foregroundColor[3] = flr*10
  foregroundColor[1] = flr * 5
  push()
  noStroke()
  fill(foregroundColor[0],foregroundColor[1],foregroundColor[2],foregroundColor[3])
  rect(0,0,width,height)
  pop()
  if(clicked){clicked = false;}
}