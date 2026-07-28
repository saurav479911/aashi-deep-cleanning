<?php

include 'includes/db.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $name = mysqli_real_escape_string($conn, $_POST['name']);
    $phone = mysqli_real_escape_string($conn, $_POST['phone']);
    $email = mysqli_real_escape_string($conn, $_POST['email']);
    $service = mysqli_real_escape_string($conn, $_POST['service']);
    $message = mysqli_real_escape_string($conn, $_POST['message']);

    // Save to Database
    $sql = "INSERT INTO contact_messages
            (name, phone, email, service, message)
            VALUES
            ('$name','$phone','$email','$service','$message')";

    mysqli_query($conn, $sql);

    // Email Notification
    $to = "aashideepcleanningservices@gmail.com";
    $subject = "New Enquiry Received";

    $email_message = "
    New Contact Form Enquiry

    Name: $name
    Phone: $phone
    Email: $email
    Service: $service

    Message:
    $message
    ";

    $headers = "From: noreply@aashicleaning.com";

    @mail($to, $subject, $email_message, $headers);

    // WhatsApp Message
    $whatsappMessage = urlencode(
        "📌 New Cleaning Service Enquiry\n\n" .
        "Name: $name\n" .
        "Phone: $phone\n" .
        "Email: $email\n" .
        "Service: $service\n\n" .
        "Message:\n$message"
    );

    // Your WhatsApp Number
    $whatsappNumber = "919942208901";

    header("Location: https://wa.me/$whatsappNumber?text=$whatsappMessage");
    exit();
}
?>