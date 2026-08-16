<?php include('db.php'); ?>

<!DOCTYPE html>
<html>
<head>
    <title>Book Cleaning Service</title>

    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>

<body>

<div class="container mt-5">

    <h2 class="mb-4">Book Your Cleaning Service</h2>

    <form action="save-booking.php" method="POST">

        <div class="mb-3">
            <label>Name</label>
            <input type="text" name="name" class="form-control" required>
        </div>

        <div class="mb-3">
            <label>Phone Number</label>
            <input type="tel" name="phone" class="form-control" required>
        </div>

        <div class="mb-3">
            <label>Email</label>
            <input type="email" name="email" class="form-control">
        </div>

        <div class="mb-3">
            <label>Select Service</label>
            <select name="service" class="form-control" required>
                <option value="">Choose Service</option>
                <option>Home Deep Cleaning</option>
                <option>Sofa Cleaning</option>
                <option>Kitchen Cleaning</option>
                <option>Bathroom Cleaning</option>
                <option>Office Cleaning</option>
            </select>
        </div>

        <button type="submit" class="btn btn-success">
            Submit Booking
        </button>

    </form>

</div>

</body>
</html>