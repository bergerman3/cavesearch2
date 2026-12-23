mousePressed = function(){
  clicking = true
  clicked = true
}

mouseReleased = function(){
  clicking = false
}

let kurrentKeys = {}

keyPressed = function(event){
  if(event.key){
    kurrentKeys[event.key] = true
    if(event.key=="f"){
      if(player.state == "WALKING"){
        player.state = "NORMAL"
      }else{
        player.state = "WALKING"
      }
    }
  }else{
    kurrentKeys[event.which + "KEY"] = true
  }
}

keyReleased = function(){
  if(event.key){
    kurrentKeys[event.key] = false
  }else{
    kurrentKeys[event.which + "KEY"] = false
  }
}