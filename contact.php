<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $name = htmlspecialchars(trim($_POST['name'] ?? ''));
    $email = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
    $message = htmlspecialchars(trim($_POST['message'] ?? ''));

    // Validation
    if (empty($name) || empty($email) || empty($message)) {
        header('Location: index.html?status=error');
        exit;
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        header('Location: index.html?status=invalid_email');
        exit;
    }

    // EMAIL SETTINGS
    $to = "modextechsolution@gmail.com";
    $subject = "New Contact Form Message - ModexTech";

    $body = "You have received a new message:\n\n";
    $body .= "Name: $name\n";
    $body .= "Email: $email\n\n";
    $body .= "Message:\n$message";

    // IMPORTANT FIX (server email use karo)
    $headers = "From: no-reply@yourdomain.com\r\n";
    $headers .= "Reply-To: $email\r\n";

    // SEND MAIL
    $mailSent = mail($to, $subject, $body, $headers);

    // THANK YOU PAGE
    echo '<!DOCTYPE html>
    <html>
    <head>
    <title>Thank You</title>
    <style>
    body{
        font-family:sans-serif;
        display:flex;
        align-items:center;
        justify-content:center;
        height:100vh;
        background:#f5f5f5;
    }
    .box{
        background:#fff;
        padding:40px;
        border-radius:20px;
        text-align:center;
        box-shadow:0 10px 30px rgba(0,0,0,0.1);
    }
    h1{color:#c9922a;}
    a{
        display:inline-block;
        margin-top:20px;
        padding:10px 20px;
        background:#c9922a;
        color:#fff;
        text-decoration:none;
        border-radius:10px;
    }
    </style>
    </head>
    <body>
    <div class="box">
        <h1>Thank You!</h1>
        <p>Your message has been received.</p>
        <a href="index.html">Go Back</a>
    </div>
    </body>
    </html>';

    exit;

} else {
    header('Location: index.html');
    exit;
}
?>