/* ---- Show current year in footer ---- */
var yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.innerHTML = new Date().getFullYear();
}


/* ---- Show / hide Future Ideas box (only on ideas.html) ---- */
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


/* ---- Contact form validation (only on contact.php) ----
   Validates the fields on the client side.
   If everything is fine, returns true, so the form
   submits normally to PHP.
*/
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

  return true;   // all good -> form submits to contact.php
}