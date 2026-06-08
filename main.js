noseX = 0;
noseY = 0;
lEyeX = 0;
rEyeX = 0;
lEyeY = 0;
rEyeY = 0;


function preload(){
    clownNose = loadImage("https://i.postimg.cc/yYzNcCJb/clown-nose.png");
    tClownNose = loadImage('https://i.postimg.cc/7ZBcjDqp/clownnose.png');
    hat = loadImage("https://i.postimg.cc/sXKq5HXT/Jurassic-Hat.png ");
    makeUp = loadImage("https://i.postimg.cc/Ls3Y7FgV/eyemakeup-removebg-preview.png");
}

function setup(){
    canvas = createCanvas(500,500);
    canvas.center();
    video = createCapture(VIDEO);
    video.size(500,500);
    video.hide();

    poseNet = ml5.poseNet(video, modelLoaded());
    poseNet.on("pose", gotPoses);
}


function modelLoaded(){
console.log("PoseNet Initialized");
}

function gotPoses(results){

    if(results.length > 0){
        console.log(results);
        noseX = results[0].pose.nose.x;
        noseY = results[0].pose.nose.y;
        lEyeX = results[0].pose.leftEye.x;
        rEyeX = results[0].pose.rightEye.x;
        lEyeY = results[0].pose.leftEye.y;
        rEyeY = results[0].pose.rightEye.y;
        
        console.log("noseX = " + noseX + ", noseY = " + noseY);
        console.log("rEyeX = " + rEyeX + ", rEyeY = " + rEyeY);
        console.log("lEyeX = " + lEyeX + ", lEyeY = " + lEyeY);

    }

}

function draw(){
    image(video, 0, 0, 500, 500);
    image(clownNose, noseX - 55, noseY - 30, 125, 125);
    image(makeUp, rEyeX - 50, rEyeY - 50, 100, 100);
    image(makeUp, lEyeX - 50, lEyeY - 50, 100, 100);
}

function takeSnapshot(){
    save("photo.png");
}

