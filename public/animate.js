var poster = document.getElementById("poster");
var section = document.getElementById("top");
var nameOfThing = document.getElementById("title");

var root = getComputedStyle(document.documentElement);
var bgc = [240, 63.5, 26.9];
var bg2c = [240, 63.5, 26.9];
var acc = [240, 63.5, 26.9];

function setup(){
    var canvas = createCanvas(windowWidth/3, windowHeight/3);
    canvas.parent(section);
    // console.log(canvas);
}

function draw(){
    colorMode(HSL);
    background(bgc);
    noStroke();
    fill(bg2c);

    if (nameOfThing.innerHTML != ""){
        bgc = [];
        bg2c = [];
        acc = [];
        var bgV = root.getPropertyValue('--bg1').trim();
        var bg2V = root.getPropertyValue('--bg2').trim();
        var accV = root.getPropertyValue('--accent').trim();
        var tracker = "";
        for (var i = 0; i < bgV.length; i++){
            if (isCharNumber(bgV[i])){
                tracker += bgV[i];
            }else{
                if(tracker.length > 0){
                    bgc.push(Number(tracker));
                    tracker = "";
                }
            }
        }

        for (var i = 0; i < bg2V.length; i++){
            if (isCharNumber(bg2V[i])){
                tracker += bg2V[i];
            }else{
                if(tracker.length > 0){
                    bg2c.push(Number(tracker));
                    tracker = "";
                }
            }
        }

        for (var i = 0; i < accV.length; i++){
            if (isCharNumber(accV[i])){
                tracker += accV[i];
            }else{
                if(tracker.length > 0){
                    acc.push(Number(tracker));
                    tracker = "";
                }
            }
        }
    }

    if ((nameOfThing.innerHTML == "The Lego Batman Movie")||(nameOfThing.innerHTML == "Brain Games")){
        square(((width+height)/240)*(frameCount%360)-height, height/4, height/2);
        
        fill(acc);
        square(width-mouseX, height-mouseY, 50);
        square(width-mouseX/3, height-mouseY/3, 30);
    }else{
        circle(width/2, ((height+width*2)/240)*(frameCount%360)-width, width);
        
        fill(acc);
        circle(width-mouseX, height-mouseY, 50);
        circle(width-mouseX/3, height-mouseY/3, 30);
        // acc.setAlpha(64);
    }

    // acc.setAlpha(255);
}

function isCharNumber(c) {
  return typeof c === 'string' && c.length === 1 && c >= '0' && c <= '9';
}

// function coraline(){
//     // console.log("did it!");
// }

// function tangled(){
//     console.log("did it!");
//     bgc = root.getPropertyValue('--bg1').trim();
//     acc = root.getPropertyValue('--accent').trim();
// }

// function tlbm(){
//     console.log("did it!");
//     bgc = root.getPropertyValue('--bg1').trim();
//     acc = root.getPropertyValue('--accent').trim();
// }

// function tnbc(){
//     console.log("did it!");
//     bgc = root.getPropertyValue('--bg1').trim();
//     acc = root.getPropertyValue('--accent').trim();
// }

// function community(){
//     console.log("did it!");
//     bgc = root.getPropertyValue('--bg1').trim();
//     acc = root.getPropertyValue('--accent').trim();
// }

// function btvs(){
//     console.log("did it!");
//     bgc = root.getPropertyValue('--bg1').trim();
//     acc = root.getPropertyValue('--accent').trim();
// }

// function ng(){
//     console.log("did it!");
//     bgc = root.getPropertyValue('--bg1').trim();
//     acc = root.getPropertyValue('--accent').trim();
// }

// function lucifer(){
//     console.log("did it!");
//     bgc = root.getPropertyValue('--bg1').trim();
//     acc = root.getPropertyValue('--accent').trim();
// }

// function b99(){
//     console.log("did it!");
//     bgc = root.getPropertyValue('--bg1').trim();
//     acc = root.getPropertyValue('--accent').trim();
// }

// function bg(){
//     console.log("did it!");
//     bgc = root.getPropertyValue('--bg1').trim();
//     acc = root.getPropertyValue('--accent').trim();
// }