<?php

include('db.php');

$name = $_POST['name'];
$phone = $_POST['phone'];
$email = $_POST['email'];
$service = $_POST['service'];

$sql = "INSERT INTO bookings
(name, phone, email, service)
VALUES
('$name','$phone','$email','$service')";

if(mysqli_query($conn,$sql))
{
    echo "
    <script>
        alert('Booking Submitted Successfully');
        window.location.href='index.php';
    </script>";
}
else
{
    echo "Error: " . mysqli_error($conn);
}

?>