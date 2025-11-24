var homeBtn = document.getElementById("homeBtn");
var taskBtn = document.getElementById("taskBtn");
var memesBtn = document.getElementById("memesBtn");
var perpsBtn = document.getElementById("perpsBtn");
var addTaskBtn = document.getElementById("addTaskBtn");
var onchainBtn = document.getElementById("onchainBtn");
var closenewTaskDivBtn = document.getElementById("closenewTaskDivBtn");


var homediv = document.getElementById("homediv");
var taskdiv = document.getElementById("taskdiv");
var filesdiv = document.getElementById("filesdiv");
var alarmsdiv = document.getElementById("alarmsdiv");
var addTaskdiv = document.getElementById("addTaskdiv");
var onchaindiv = document.getElementById("onchaindiv");


homeBtn.addEventListener("click", function() {
    addTaskdiv.style.display = "none";
    homediv.style.display = "flex";
    taskdiv.style.display = "none";
    filesdiv.style.display = "none";
    alarmsdiv.style.display = "none";
    onchaindiv.style.display = "none";
});
taskBtn.addEventListener("click", function() {
    addTaskdiv.style.display = "none";
    homediv.style.display = "none";
    taskdiv.style.display = "flex";
    filesdiv.style.display = "none";
    alarmsdiv.style.display = "none";
    onchaindiv.style.display = "none";
});
memesBtn.addEventListener("click", function() {
    addTaskdiv.style.display = "none";
    homediv.style.display = "none";
    taskdiv.style.display = "none";
    filesdiv.style.display = "block";
    alarmsdiv.style.display = "none";
    onchaindiv.style.display = "none";
});

perpsBtn.addEventListener("click", function() {
    addTaskdiv.style.display = "none";
    homediv.style.display = "none";
    taskdiv.style.display = "none";
    filesdiv.style.display = "none";
    alarmsdiv.style.display = "block";
    onchaindiv.style.display = "none";
}); 

onchainBtn.addEventListener("click", function() {
    addTaskdiv.style.display = "none";
    homediv.style.display = "none";
    taskdiv.style.display = "none";
    filesdiv.style.display = "none";
    alarmsdiv.style.display = "none";
    onchaindiv.style.display = "block";
}); 

addTaskBtn.addEventListener("click", function() {
    addTaskdiv.style.display = "none";
    taskdiv.style.display = "none";
    homediv.style.display = "none";
    filesdiv.style.display = "none";
    alarmsdiv.style.display = "none";
    addTaskdiv.style.display = "block";
});

closenewTaskDivBtn.addEventListener("click", function() {
    addTaskdiv.style.display = "none";
    taskdiv.style.display = "flex";
    homediv.style.display = "none";
    filesdiv.style.display = "none";
    alarmsdiv.style.display = "none";
});



var eyebutton = document.getElementById("eyebutton");

eyebutton.addEventListener("click", function(){
    // eyebutton.setAttribute("src", "./Images/hide.png")
    console.log("hi sage")
// change eye icon function
})


