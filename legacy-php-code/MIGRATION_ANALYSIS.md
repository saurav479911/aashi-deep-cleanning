# Migration Analysis

## Pages (PHP Page → Next.js Route)
- `index.php` → `/`
- `about-us.php` → `/about-us`
- `services.php` → `/services`
- `contact-us.php` → `/contact-us`
- `book-now.php` → `/book-now`
- `bookings.php` → Admin view logic (replaced by `/admin/bookings`)
- `gallery.php` → `/gallery`
- `reviews.php` → `/reviews`
- `blogs.php` → `/blogs`

## Services (PHP Service → Next.js Route)
- `services/bathroom-cleaning.php` → `/services/bathroom-cleaning`
- `services/carpet-cleaning.php` → `/services/carpet-cleaning`
- `services/commercial-cleaning.php` → `/services/commercial-cleaning`
- `services/corporate-office-cleaning.php` → `/services/corporate-office-cleaning`
- `services/home-deep-cleaning.php` → `/services/home-deep-cleaning`
- `services/housekeeping-services.php` → `/services/housekeeping-services`
- `services/kitchen-cleaning.php` → `/services/kitchen-cleaning`
- `services/maid-services.php` → `/services/maid-services`
- `services/office-cleaning.php` → `/services/office-cleaning`
- `services/restaurant-cleaning.php` → `/services/restaurant-cleaning`
- `services/sofa-cleaning.php` → `/services/sofa-cleaning`

## Forms & Backend Action Scripts
- `save-booking.php` → Replaced by `POST /api/bookings`
- `contact-process.php` → Replaced by `POST /api/contact`
- `admin/view-messages.php` → Replaced by `/admin/messages` (with API `GET /api/admin/messages`)

## Sections & Includes (PHP → React Components)
- `includes/header.php` → `components/layout/Header.tsx`
- `includes/footer.php` → `components/layout/Footer.tsx`
- `includes/page-banner.php` → `components/layout/PageBanner.tsx`
- `sections/home.php` → `components/sections/HomeSection.tsx`
- `sections/about-us.php` → `components/sections/AboutSection.tsx`
- `sections/services.php` → `components/sections/ServicesSection.tsx`
- `sections/counter-section.php` → `components/sections/CounterSection.tsx`
- `sections/blogs.php` → `components/sections/BlogSection.tsx`
- `sections/reviews-section.php` → `components/sections/ReviewsSection.tsx`
- `sections/contact-us.php` → `components/sections/ContactSection.tsx`
