/* ---- Show current year in footer ---- */
document.getElementById("year").innerHTML = new Date().getFullYear();


/* ---- Show / hide Future Ideas box ---- */
function toggleIdeas() {
  var box = document.getElementById("ideaBox");
  var btn = document.getElementById("ideasBtn");

  if (box.style.display == "none") {
    box.style.display = "block";
    btn.innerHTML = "Hide Ideas";
  } else {
    box.style.display = "none";
    btn.innerHTML = "Show Ideas";
  }
}


/* ---- Contact form validation ---- */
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

  // Build a mailto link and open it
  var subject = "Message from " + name;
  var body = "Name: " + name + "\nEmail: " + email + "\n\n" + message;

  window.location.href = "mailto:abenezeredu2018@gmail.com" +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);

  document.getElementById("formStatus").innerHTML =
    "Your email app is opening. Thank you, " + name + "!";

  return false;
}