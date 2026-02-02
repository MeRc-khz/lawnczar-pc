<?php 
$db_host = getenv('DB_HOST') ?: "localhost";
$db_username = getenv('DB_USER') ?: "root";
$db_pass = getenv('DB_PASS') ?: "";
$db_name = getenv('DB_NAME') ?: "lawnczars";

$myComm = mysqli_connect($db_host, $db_username, $db_pass, $db_name) or die("couldn't connect to mysql: " . mysqli_connect_error());

?>