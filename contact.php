<?php
$sent  = false;
$error = "";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
  $name    = trim($_POST["name"]);
  $email   = trim($_POST["email"]);
  $message = trim($_POST["message"]);

  if ($name == "" || $email == "" || $message == "") {
    $error = "Please fill in all fields.";
  } elseif (strpos($email, "@") === false) {
    $error = "Please enter a valid email address. with @gmail.com, or anything";
  } else {

    $dataDir = __DIR__ . "/data-messages";
    if (!is_dir($dataDir)) {
      mkdir($dataDir);
    }


    $entry  = "----\n";
    $entry = $entry."Name: "    . $name    . "\n";
    $entry = $entry."Email: "   . $email   . "\n";
    $entry = $entry."Message: " . $message . "\n";
    $entry = $entry."Date: "    . date("Y-m-d H:i:s") . "\n\n";

    file_put_contents($dataDir."/messages.txt", $entry, FILE_APPEND);

    header("Location: contact.php?sent=1");
    exit;
    if (isset($_GET["sent"]) && $_GET["sent"] == "1") {
        $sent = true;
        }        
      }
}
?>
<!DOCTYPE html>
<html>
<head>
  <title>Abenezer Tsegaye - Contact</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="header">
  <a href="index.html">Abenezer</a>
  <a href="about.html">About</a>
  <a href="skills.html">Skills</a>
  <a href="projects.html">Projects</a>
  <a href="ideas.html">Ideas</a>
  <a href="education.html">Education</a>
  <a href="contact.php">Contact</a>
</div>

<div class="section">
  <h2>Contact Me</h2>
  <p>
    If you'd like to get in touch - about a project, an idea, or just to say hello -
    use any of the details below, with the common platforms...<br>
    or send a message with the form.
  </p>

  <table cellpadding="10" cellspacing="5">
    <tr>
      <th>Method</th>
      <th>Details</th>
    </tr>
    <tr>
      <td>Email</td>
      <td><a href="mailto:abenezeredu2018@gmail.com">abenezeredu2018@gmail.com</a></td>
    </tr>
    <tr>
      <td>GitHub</td>
      <td>
        <a href="https://github.com/Abenezer-401/" target="_blank">
          github.com/Abenezer-401
        </a>
      </td>
    </tr>
    <tr>
      <td>LinkedIn</td>
      <td><a href="https://www.linkedin.com/in/abenezer-tsegaye-284b97430/?lipi=urn%3Ali%3Apage%3Ap_mwlite_feed%3BBzGWiw9kRVeY3HFOgLDgUw%3D%3D" target="_blank">linkedin.com/in/abenezer-tsegaye</a></td>
    </tr>
    <tr>
      <td>Location</td>
      <td>Bahir Dar, Ethiopia</td>
    </tr>
  </table>
</div>

<div class="section">
  <h2>Send a Message</h2>
  <p>
    Fill in the form below and click <strong>Send Message</strong>. Your message
    will be saved on the server and I'll get back to you.
  </p>

  <?php if ($sent): ?>
    <p class="success">Thank you! Your message was received.</p>
  <?php endif; ?>

  <?php if ($error != ""): ?>
    <p class="error"><?php echo $error; ?></p>
  <?php endif; ?>

  <form method="post" action="contact.php" onsubmit="return sendMessage()">
    <p>
      <label for="name">Name:</label><br>
      <input type="text" id="name" name="name">
    </p>
    <p>
      <label for="email">Email:</label><br>
      <input type="email" id="email" name="email">
    </p>
    <p>
      <label for="message">Message:</label><br>
      <textarea id="message" name="message" rows="6" cols="45"></textarea>
    </p>
    <p>
      <input type="submit" value="Send Message">
    </p>
  </form>
    <p>
I will see it and I send you my response in email, Okay...
  </p>
</div>

<div class="footer">
  <p><span id="month"></span> <span id="year"></span></p>
</div>

<script src="index.js"></script>
</body>
</html>