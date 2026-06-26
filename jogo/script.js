<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
body{
    margin:0;
    overflow:hidden;
    background:#222;
}

#player{
    position:absolute;
    width:256px;
    height:256px;
    left:50%;
    top:50%;
    transform:translate(-50%,-50%);
    pointer-events:none;
}
</style>
</head>
<body>

<video id="player" muted loop playsinline>
    <source src="assets/walk_front.mp4" type="video/mp4">
</video>

<script>

const player = document.getElementById("player");

let x = window.innerWidth / 2;
let y = window.innerHeight / 2;

const speed = 5;

const keys = {};

window.addEventListener("keydown", e => {

    keys[e.key] = true;

    if(player.paused){
        player.play();
    }
});

window.addEventListener("keyup", e => {

    keys[e.key] = false;

    if(
        !keys["ArrowUp"] &&
        !keys["ArrowDown"] &&
        !keys["ArrowLeft"] &&
        !keys["ArrowRight"]
    ){
        player.pause();
        player.currentTime = 0;
    }
});

function trocarVideo(src){

    if(player.dataset.video === src) return;

    player.dataset.video = src;

    player.src = src;
    player.play();
}

function update(){

    if(keys["ArrowUp"]){

        y -= speed;
        trocarVideo("assets/walk_back.mp4");
    }

    if(keys["ArrowDown"]){

        y += speed;
        trocarVideo("assets/walk_front.mp4");
    }

    if(keys["ArrowLeft"]){

        x -= speed;
        trocarVideo("assets/walk_left.mp4");
    }

    if(keys["ArrowRight"]){

        x += speed;
        trocarVideo("assets/walk_right.mp4");
    }

    player.style.left = x + "px";
    player.style.top = y + "px";

    requestAnimationFrame(update);
}

update();

</script>

</body>
</html>