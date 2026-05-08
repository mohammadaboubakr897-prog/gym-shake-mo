function showMotivation(){

document.getElementById("motivationText").innerHTML =
"Train hard and never quit.";

}

function showWorkout(){

var workouts = [
"20 push ups and 3 rounds shadow boxing.",
"30 jabs and 20 squats.",
"5 minutes jump rope.",
"Practice jab cross hook combination."
];

var randomNumber = Math.floor(Math.random() * workouts.length);

document.getElementById("workoutText").innerHTML =
workouts[randomNumber];

}

function checkForm(){

var name = document.getElementById("name").value;
var email = document.getElementById("email").value;
var message = document.getElementById("message").value;

if(name == "" || email == "" || message == ""){

document.getElementById("formMessage").innerHTML =
"Please fill all fields.";

return false;

}

document.getElementById("formMessage").innerHTML =
"Message submitted.";

return false;

}
