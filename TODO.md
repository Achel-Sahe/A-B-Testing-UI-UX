# TODO — Jelajahi Jabar Design Preference Lab

## [x] Responsive study shell and brand navigation
- Build the frontend-only interactive A/B testing website using React, Vite, TypeScript, Tailwind CSS v4, Lucide React, and React Hooks; use no backend, database, authentication, or external API.
- Include a sticky navbar with the Jelajahi Jabar logo/wordmark, an A/B Testing badge, Design Lab navigation, About navigation, and a minimal user/profile icon.
- Follow the supplied reference as the source of truth for layout, visual hierarchy, spacing, typography, colors, and overall aesthetic; use botanical green, cream backgrounds, editorial serif headings, minimal sans-serif body text, subtle borders, rounded corners, and soft shadows.
- Use the specified colors: background #F8FBF1; surface #FFFFFF; surface dim #D8DBD2; primary #165413; primary container #306D29; light green #A9ED99; text #1D1D17; secondary #63603A; secondary container #E7EBB1; tertiary #994267; tertiary container #FFCEDD; outline #717A6C.
- Provide accessible semantic HTML, reusable components, and a clean readable TypeScript structure.

## [x] Hero and study progress
- Show the heading “Help us choose the better experience.” and supporting description explaining the A/B design experiment.
- Include a study progress card showing the number of selected categories out of 3 and Navbar, Hero, and Gallery selection statuses.

## [x] Static image comparison options
- Present three comparison sections: Navbar titled “Top Navigation & Brand Presence”; Hero titled “First Impression & Storytelling”; Gallery titled “Destination Showcase Layout”. Each section has two comparison cards with preview image, label, short description, and selection button.
- Navbar options are Version A — Minimal Editorial and Version B — Expressive Botanical.
- Hero options are Version A — Split Editorial and Version B — Centered Immersive.
- Gallery options are Version A — Uniform 3-Column Grid and Version B — Editorial Masonry.
- All six A/B comparison previews MUST be static images. Do not recreate preview designs using HTML, CSS, React components, or nested website layouts. Use standard responsive image elements with appropriate aspect ratios and these configurable asset paths: /images/comparisons/navbar-a.png, /images/comparisons/navbar-b.png, /images/comparisons/hero-a.png, /images/comparisons/hero-b.png, /images/comparisons/gallery-a.png, /images/comparisons/gallery-b.png. If image files are unavailable, create properly sized placeholders while keeping the image paths configurable.

## [x] Independent choices and live summary
- Each comparison category has independent selection state. Users can select Navbar A or B, Hero A or B, and Gallery A or B. Only one selection per category is allowed, and selections do not affect other categories.
- When selected, display a forest-green border, subtle green background emphasis, and a check icon; update the live selection summary and progress indicator.
- Provide a fixed or sticky selection summary near the bottom of the page showing Navbar, Hero, and Gallery selected versions.
- Keep the submission button disabled until all three categories have selections.

## [x] WhatsApp submission and configuration
- Store the destination phone number in a centralized configuration file so it can easily be changed.
- On submission, generate a formatted WhatsApp message: “Hello! I would like to submit my preferences for the Jelajahi Jabar A/B Testing study.” followed by Navbar, Hero, and Gallery selections in the format “Category: Version A/B — Option Name”.
- Open WhatsApp using https://wa.me/PHONE_NUMBER?text=ENCODED_MESSAGE.

## [x] Responsive footer and study attribution
- On desktop show two comparison cards side-by-side; on tablet maintain two columns where possible; on mobile stack comparison cards vertically and keep selection buttons accessible.
- Make the summary and submission button mobile-friendly.
- Footer includes Jelajahi Jabar branding, a short description of the A/B testing study, and copyright information.
