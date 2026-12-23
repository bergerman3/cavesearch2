let Rock = function(x,y,kind,flr){
  this.x = x
  this.y = y
  this.size = 50
  this.hp  = 5
  this.mhp = 5
  this.destroy=false
  if(kind==0){ //stone
    this.hp = 5 + flr
    this.mhp = 5 + flr
    this.type = 0
  }else if(kind==1){ //iron
    this.hp = 10 + flr
    this.mhp = this.hp
    this.type = 1
  }else if(kind==2){ //gold
    this.hp = 15 + flr
    this.mhp = this.hp
    this.type = 2
  }else if(kind==3){//diamonds
    this.hp = 20 + flr
    this.mhp = this.hp
    this.type = 3
  }else if(kind==4){//lazerite
    this.hp = 25 + flr
    this.mhp = this.hp
    this.type = 4
  }else if(kind=="W"){//Wood
    this.hp = 5
    this.mhp = 5
    this.type = "W"
  }
  this.display = function(){
    if(this.hp<=0){
      this.destroy=true
    }
    push()
    strokeWeight(5)
    switch(this.type){
      case 0:
        fill(102,105,103)
        stroke(122,125,123)
        break;
      case 1:
        fill(212,212,212)
        stroke(232,232,232)
        break;
      case 2:
        fill(219,212,0)
        stroke(239,232,20)
        break;
      case 3:
        fill(20,210,230)
        stroke(40,230,250)
        break;
      case 4:
        fill(42,209,0)
        stroke(62,229,20)
        break;
      case "W":
        noFill()
        stroke(171, 126, 55)
    }
    let fp = min((this.mhp-this.hp)/this.mhp,0.8)
    rect(this.x*50+2.5+fp*25,this.y*50+2.5+fp*25,45-fp*50,45-fp*50)
  }
}
let nWithin = function(test,left,right){
  return test > left && test < right
}
let nWithinStrict = function(test,left,right){
    return test >= left && test <= right
}
let playerIdea = function(){
  this.x = 25
  this.y = 325
  this.speed=5
  this.walkstop = 0.2
  this.canJump = true
  this.jumpPower = 8
  this.velocity = [0,0]
  this.hp = 100
  this.mhp = 100
  this.bounced = [0,0]
  this.size=40
  this.jumpFrames=0
  this.framesIn=0
  this.mineCD = 0
  this.equipped = "Pickaxe"
  this.state = "NORMAL" //varies between NORMAL and WALKING
  this.display = function(){
    let boldness = 50
    if(this.state=="NORMAL"){
      this.speed = 5
      this.jumpPower = 8
    }else if(this.state=="WALKING"){
      this.speed = 3
      this.jumpPower = 6
      boldness = 200
    }
    push()
    stroke(7,143,0)
    strokeWeight(5)
    fill(27,163,20)
    circle(this.x,this.y,this.size)
    pop()
    push()
    noFill()
    stroke(200,200,200,boldness)
    circle(this.x,this.y,this.size*7.5)
    pop()
    //knowing this function will run each frame, we will run movement here too
    this.x += this.velocity[0]
    this.y += this.velocity[1]

    this.bounced[0] -= 1
    this.bounced[1] -= 1
    this.framesIn+=1
    
    if(this.velocity[0] != 0){
      this.velocity[0] -= this.walkstop * (this.velocity[0]/abs(this.velocity[0]))
      this.velocity[0] = round(this.velocity[0]*10)/10
    }
    if(this.velocity[1] != 0){
      this.velocity[1] = round(this.velocity[1]*10)/10
    }
    if(this.velocity[1] > 40){
      this.velocity[1] -= 0.2
    }
    this.canJump = false
    this.jumpFrames-=1
    this.mineCD-=1
    let momentum = sqrt(pow(this.velocity[0],2)+pow(this.velocity[1],2))
    momentum *= this.size^2
    for(var n1 in rockArray){
      if(!rockArray[n1]){continue;}
      let rock = rockArray[n1]
      let fp = min((rock.mhp-rock.hp)/rock.mhp,0.8)
      let rockX = [
        rock.x*50 + (fp)*25,
        rock.x*50 - (fp)*25 + 50
      ]
      let rockY = [
        rock.y*50 + (fp)*25,
        rock.y*50 - (fp)*25 + 50
      ]
      let l = false
      let r = false
      let m = false
      let b = false
      let t = false
      let m2 = false
      if(nWithin(this.x+this.size/2-1,rockX[0],rockX[1])){
        //this.velocity[0] *= -0.25
        l = true
      }
      if(nWithin(this.x,rockX[0],rockX[1])){
        //this.velocity[0] *= -0.25
        m = true
      }
      if(nWithin(this.x-this.size/2-1,rockX[0],rockX[1])){
        //this.velocity[0] *= -0.25
        r = true
      }
      if(nWithin(this.y+this.size/2,rockY[0],rockY[1])){
        b = true
      }
      if(nWithin(this.y-this.size/2,rockY[0],rockY[1])){
        t = true
      }
      if(nWithin(this.y,rockY[0],rockY[1])){
        m2 = true
      }
      let collides = false;
      if(l&&b||r&&b||m&&b||m2&&l||m2&&r){
        if(momentum>=500){
          rock.hp-=round(momentum/100)
          this.velocity[0] /= sqrt(1.5)
          this.velocity[1] /= sqrt(1.5)
          if(rock.hp<=0){
            continue;
          }
        }
      }
      if(m&&m2){
        if(this.framesIn<=1){
          rock.destroy=true
        }
      }
      if(l&&b||r&&b){
        this.canJump=true
      }
      if(m&&b){
        if(this.velocity[1]>=0){this.velocity[1] *= -0.2}else if(this.y+10>rockY[0]){this.y-=(this.y-rockY[0])+25}
        this.canJump = true
      }else if(m&&t){
        this.velocity[1] = min(this.velocity[1],0)
        this.velocity[1] += this.speed
      }
      if(m2&&l){
        if(this.bounced[1]<=0){
          this.velocity[0] = max(this.velocity[0],0)
          this.velocity[0] -= this.speed
        }else{
          this.velocity[0] = 0
          this.x -= 5
        }
        this.bounced[0] = 5
      }
      if(m2&&r){
        if(this.bounced[0]<=0){
          this.velocity[0] = min(this.velocity[0],0)
          this.velocity[0] += this.speed
        }else{
          this.velocity[0] = 0
          this.x += 5
        }
        this.bounced[1] = 5
      }
    }
    if(this.canJump == false){
      this.velocity[1] += 0.2
    }
    if(this.x>=600){
      if(mapx<9){
        mapx+=1
        this.x=5
        this.framesIn=0
      }else{
        if(this.bounced[1]<=0){
          this.velocity[0] = max(this.velocity[0],0)
          this.velocity[0] -= this.speed
        }else{
          this.velocity[0] = 0
          this.x -= 5
        }
        this.bounced[0] = 5
      }
    }else if(this.x<=0){
      if(mapx>0){
        mapx-=1
        this.x=595
        this.framesIn=0
      }else{
        if(this.bounced[0]<=0){
          this.velocity[0] = min(this.velocity[0],0)
          this.velocity[0] += this.speed
        }else{
          this.velocity[0] = 0
          this.x += 5
        }
        this.bounced[1] = 5
      }
    }
    if(this.y>=600){
      if(flr<9){
        flr+=1
        this.y=5
        this.framesIn=0
      }else{
        if(this.velocity[1]>=0){this.velocity[1] *= -0.1}else{this.y=600}
        this.canJump = true
      }
    }else if(this.y<=0){
      if(flr>0){
        flr-=1
        this.y=545
        this.framesIn=0
      }else{
        this.velocity[1] = min(this.velocity[1],0)
        this.velocity[1] += this.speed
      }
    }
  }
  this.jump = function(){
    if(this.canJump&&this.jumpFrames<=0){
      this.velocity[1] -= this.jumpPower
      this.canJump = false
      this.jumpFrames=60
    }
  }
  this.mine = function(){
    if(this.mineCD<=0){
      this.mineCD=5
      let xApprox = ceil(mouseX/50) -1
      let yApprox = ceil(mouseY/50) -1
      for(let n4 in rockArray){
        if(!rockArray[n4]){continue;}
        if(rockArray[n4].x==xApprox&&rockArray[n4].y==yApprox){
          rockArray[n4].hp -= 1
        }
      }
    }
  }
}
