<?php

$host = "localhost";
$username = "root";
$password = "";
$database = "aashi_cleaning";

$conn = mysqli_connect($host, $username, $password, $database);

if (!$conn) {
    die("Connection Failed: " . mysqli_connect_error());
}

?>