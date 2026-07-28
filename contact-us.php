<?php include 'includes/header.php'; ?>

<?php
$page_title = "Our Gallery";
$banner_image = "/AASHI-DEEP-CLEANNING/assets/image/gallery-banner.jpg";

include('includes/page-banner.php');
?>


<!-- Contact Hero -->

<section class="bg-light py-5">
    <div class="container text-center">

        <h1 class="fw-bold">Contact Us</h1>

        <p class="lead">
            Get in touch with Aashi Deep Cleaning Services for residential and commercial cleaning solutions.
        </p>

    </div>
</section>

<!-- Contact Info Cards -->

<section class="py-5 bg-light">

    <div class="container">

        <div class="row g-4">

            <div class="col-lg-4">

                <div class="card border-0 shadow text-center p-4 h-100">

                    <i class="bi bi-geo-alt display-4 text-primary"></i>

                    <h3 class="mt-3 fw-bold">
                        Visit Us At
                    </h3>

                    <p class="mb-0">
                        Alpha 1 , C Market 
                        Greater Noida 
                        201310
                    </p>

                </div>

            </div>

            <div class="col-lg-4">

                <div class="card border-0 shadow text-center p-4 h-100">

                    <i class="bi bi-telephone display-4 text-primary"></i>

                    <h3 class="mt-3 fw-bold">
                        Contact Numbers
                    </h3>

                    <p class="mb-0">
                        +91 9942208901
                    </p>

                </div>

            </div>

            <div class="col-lg-4">

                <div class="card border-0 shadow text-center p-4 h-100">

                    <i class="bi bi-envelope display-4 text-primary"></i>

                    <h3 class="mt-3 fw-bold">
                        Email Us
                    </h3>

                    <p class="mb-0">
                        Aashideepcleanning@gmail.com
                    </p>

                </div>

            </div>

        </div>

    </div>

</section>

<!-- Map + Contact Form -->

<section class="py-5 contact-section">

    <div class="container">

        <div class="row g-4">

            <!-- Map -->

            <div class="col-lg-5">

                <div class="shadow rounded overflow-hidden">

                    <iframe
                        src="https://maps.google.com/maps?q=Dharuhera%20Haryana&t=&z=13&ie=UTF8&iwloc=&output=embed"
                        width="100%"
                        height="650"
                        style="border:0;"
                        allowfullscreen=""
                        loading="lazy">
                    </iframe>

                </div>

            </div>

            <!-- Form -->

            <div class="col-lg-7">

                <div class="contact-form shadow rounded p-5 bg-white">

                    <h2 class="fw-bold mb-3">
                        Leave a Message
                    </h2>

                    <p class="text-muted mb-4">
                        Feel free to contact us. Required fields are marked *
                    </p>

                    <form action="contact-process.php" method="POST">

                        <div class="row">

                            <div class="col-md-6 mb-4">

                                <label class="form-label">
                                    Name *
                                </label>

                                <input type="text"
                                    name="name"
                                    class="form-control form-control-lg"
                                    placeholder="Enter your name"
                                    required>

                            </div>

                            <div class="col-md-6 mb-4">

                                <label class="form-label">
                                    Number *
                                </label>

                                <input type="tel"
                                    name="phone"
                                    class="form-control form-control-lg"
                                    placeholder="Enter your number"
                                    required>

                            </div>

                            <div class="col-md-6 mb-4">

                                <label class="form-label">
                                    Email
                                </label>

                                <input type="email"
                                    name="email"
                                    class="form-control form-control-lg"
                                    placeholder="Enter your email">

                            </div>

                            <div class="col-md-6 mb-4">

                                <label class="form-label">
                                    Services *
                                </label>

                                <select name="service"
                                    class="form-select form-select-lg"
                                    required>

                                    <option value="">
                                        Select a Service
                                    </option>

                                    <option>Home Deep Cleaning</option>
                                    <option>Office Cleaning</option>
                                    <option>Sofa Cleaning</option>
                                    <option>Carpet Cleaning</option>
                                    <option>Kitchen Cleaning</option>
                                    <option>Bathroom Cleaning</option>
                                    <option>Commercial Cleaning</option>
                                    <option>Housekeeping Services</option>
                                    <option>Maid Services</option>

                                </select>

                            </div>

                            <div class="col-12 mb-4">

                                <label class="form-label">
                                    Message
                                </label>

                                <textarea
                                    name="message"
                                    rows="6"
                                    class="form-control"
                                    placeholder="Enter your message"></textarea>

                            </div>

                            <div class="col-12">

                                <button type="submit"
                                    class="btn btn-primary btn-lg">

                                    Send Message

                                </button>

                            </div>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    </div>

</section>

<?php include 'includes/footer.php'; ?>