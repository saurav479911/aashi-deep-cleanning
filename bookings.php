<?php include('db.php'); ?>

<table border="1" cellpadding="10">

<tr>
    <th>ID</th>
    <th>Name</th>
    <th>Phone</th>
    <th>Email</th>
    <th>Service</th>
    <th>Date</th>
</tr>

<?php

$result = mysqli_query($conn,"SELECT * FROM bookings ORDER BY id DESC");

while($row = mysqli_fetch_assoc($result))
{
?>

<tr>
    <td><?php echo $row['id']; ?></td>
    <td><?php echo $row['name']; ?></td>
    <td><?php echo $row['phone']; ?></td>
    <td><?php echo $row['email']; ?></td>
    <td><?php echo $row['service']; ?></td>
    <td><?php echo $row['booking_date']; ?></td>
</tr>

<?php } ?>

</table>