<?php
session_start();

if (isset($_POST['login'])) {

    $username = $_POST['username'];
    $password = $_POST['password'];

    // Static credentials (demo purpose)
    $correct_username = "admin";
    $correct_password = "12345";

    if ($username === $correct_username && $password === $correct_password) {
        $_SESSION['user'] = $username;
        header("Location: index.html");
        exit();
    } else {
        echo "Invalid username or password";
    }
}
?>