var yearEL = document.getElementById("year");
var monthEL = document.getElementById("month");

month.innerHTML = new Date().toLocaleString("en-US", { month: "short" });
yearEL.innerHTML = new Date().getFullYear();


function toggleIdeas() {
  var box = document.getElementById("ideaBox");
  var btn = document.getElementById("ideasBtn");

  if (box.style.display == "none") {
    box.style.display = "block";
    btn.innerHTML = "hide";
  } else {
    box.style.display = "none";
    btn.innerHTML = "Show Ideas";
  }
}

function toggleHobbyProjects() {
  var hobbyProjects = document.getElementById("hobbyProjectsH");
  var hobbyProjectsBtn = document.getElementById("hobbyProjectsBtnH");

  if (hobbyProjects.style.display == "none") {
    hobbyProjects.style.display = "block";
    hobbyProjectsBtn.innerHTML = "hide...";
  } else {
    hobbyProjects.style.display = "none";
    hobbyProjectsBtn.innerHTML = "show hobby projects";
  }
}

function sendMessage() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var message = document.getElementById("message").value;

  if (name == "") {
    window.alert("Please enter your name.");
    return false;
  }

  if (email == "") {
    window.alert("Please enter your email.");
    return false;
  }

  if (email.indexOf("@") == -1) {
    window.alert("Please enter a valid email address.");
    return false;
  }

  if (message == "") {
    window.alert("Please enter a message.");
    return false;
  }

  return true; 
}