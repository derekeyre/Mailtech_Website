# Mailtech Website

A modern, professional B2B industrial equipment distributor website for Mailtech, a mailing and printing equipment distributor established in 1977.

## 🚀 Overview

This is a complete static HTML/CSS/JavaScript website built to be portable and easily converted to any platform (Framer, WordPress, etc.). The site follows modern design principles with a clean, professional aesthetic suitable for B2B industrial equipment sales.

## 📋 Features

- **Responsive Design**: Mobile-first approach with breakpoints at 768px and 1200px
- **Modern UI/UX**: Clean, professional design with smooth animations and transitions
- **Accessible**: Semantic HTML, ARIA labels, keyboard navigation support
- **SEO Optimized**: Proper meta tags, semantic structure, descriptive alt text
- **Interactive Components**:
  - Sticky navigation with dropdown menu
  - Mobile hamburger menu
  - Image carousel with thumbnails
  - Modal overlays for forms
  - Form validation
  - Smooth scroll animations
  - Category filtering

## 🎨 Design System

### Colors
- Primary Background: `#FFFFFF` (white)
- Accent Color: `#2B5F8F` (deep blue)
- Text Primary: `#1A202C` (dark gray)
- Text Secondary: `#4A5568` (medium gray)
- Success: `#10B981` (green)
- Light Gray: `#F7FAFC`

### Typography
- Font Family: Inter or system font stack
- Eyebrow text: 14px, uppercase, letter-spacing 1px
- Display headlines: 48-56px, weight 700
- Section headlines: 32-40px, weight 600
- Body copy: 18-20px, line-height 1.6

### Components
- Border radius: 12-16px for cards and images
- Shadows: Subtle, layered approach
- Buttons: Pill-shaped (50px border-radius)
- Hover effects: Lift 2-4px with smooth transitions

## 📁 File Structure

```
/
├── index.html                  # Homepage
├── about.html                  # About page
├── products.html               # Products landing page
├── manufacturers.html          # Manufacturers page
├── videos.html                 # Videos page
├── contact.html                # Contact page
├── css/
│   └── main.css               # Complete stylesheet
├── js/
│   └── main.js                # All JavaScript functionality
├── images/
│   └── placeholders/          # Placeholder images
├── products/
│   ├── mailing-equipment.html
│   ├── variable-web-printing.html
│   ├── packaging-equipment.html
│   ├── supplies-and-parts.html
│   └── mailing-equipment/
│       └── dpi-m7-hawk-inkjet.html  # Example product page
└── README.md
```

## 🛠️ Setup Instructions

### Basic Setup (Static Hosting)

1. **Clone or download the repository**
   ```bash
   git clone <repository-url>
   cd Mailtech_Website
   ```

2. **Open in a web browser**
   - Simply open `index.html` in any modern web browser
   - Or use a local development server (recommended)

### Using a Local Development Server

**Option 1: Python**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Option 2: Node.js (http-server)**
```bash
npx http-server -p 8000
```

**Option 3: VS Code Live Server**
- Install the "Live Server" extension
- Right-click on `index.html`
- Select "Open with Live Server"

Then visit: `http://localhost:8000`

### Deployment

This static website can be deployed to any web hosting service:

**Recommended Hosting Providers:**
- **Netlify**: Drag & drop the folder or connect to Git
- **Vercel**: Deploy with one click
- **GitHub Pages**: Push to GitHub and enable Pages
- **AWS S3**: Static website hosting
- **Traditional Web Hosting**: Upload via FTP/SFTP

**Deployment Steps (Netlify Example):**
1. Create account at netlify.com
2. Drag the entire folder into Netlify
3. Site is live instantly with HTTPS

## 🔧 Customization Guide

### Replacing Placeholder Content

1. **Images**
   - Replace `[Placeholder Image: ...]` text with actual images
   - Recommended formats: JPG for photos, PNG for logos, WebP for modern browsers
   - Optimize images before uploading (recommended tools: TinyPNG, ImageOptim)

2. **Text Content**
   - Search for `[Placeholder:` to find all placeholder text
   - Replace with actual copy maintaining similar length for layout consistency

3. **Colors**
   - All colors are defined as CSS custom properties in `css/main.css`
   - Update values in the `:root` selector to change site-wide colors

4. **Fonts**
   - To use a custom font, add the font files to a `/fonts` directory
   - Update the `--font-family` variable in `css/main.css`
   - Or use Google Fonts by adding the link in the `<head>` of each HTML file

### Adding New Products

1. **Copy the product template**
   ```bash
   cp products/mailing-equipment/dpi-m7-hawk-inkjet.html products/mailing-equipment/new-product.html
   ```

2. **Update the content**
   - Change breadcrumbs, title, product information
   - Add product images to carousel
   - Update related products section

3. **Add to category page**
   - Add a product card in the appropriate category page
   - Link to your new product page

### Adding New Pages

1. **Copy an existing page as a template**
2. **Update navigation links** in the header to include the new page
3. **Update footer links** if the page should appear there
4. **Ensure consistent file paths** for CSS and JS includes

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px
- **Mobile**: Below 768px

All layouts automatically adapt to screen size. Test thoroughly on actual devices.

## 🧪 Testing Checklist

Before going live, test:

- [ ] All navigation links work correctly
- [ ] Forms validate properly
- [ ] Mobile menu opens and closes
- [ ] Contact form submits (update with your backend)
- [ ] Carousel navigation works (arrows, thumbnails, keyboard, touch)
- [ ] Modal opens and closes properly
- [ ] All images load correctly
- [ ] Site is readable on mobile devices
- [ ] Site works in multiple browsers (Chrome, Firefox, Safari, Edge)
- [ ] Page load speed is acceptable
- [ ] All external links open in new tabs
- [ ] Phone numbers are clickable on mobile

## 🔌 Integration Notes

### Form Submissions

The contact form and email capture modal currently log to console. To make them functional:

**Option 1: Formspree (Easiest)**
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
  <!-- Keep existing form fields -->
</form>
```

**Option 2: Netlify Forms**
```html
<form name="contact" method="POST" data-netlify="true">
  <!-- Keep existing form fields -->
</form>
```

**Option 3: Custom Backend**
Update the form submission handlers in `js/main.js` to POST to your API endpoint.

### Analytics

Add Google Analytics by inserting this before the closing `</head>` tag:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Adding Real Videos

Replace video placeholders in `videos.html` with:

**YouTube:**
```html
<iframe width="560" height="315"
  src="https://www.youtube.com/embed/VIDEO_ID"
  frameborder="0" allowfullscreen>
</iframe>
```

**Vimeo:**
```html
<iframe src="https://player.vimeo.com/video/VIDEO_ID"
  width="640" height="360" frameborder="0"
  allow="autoplay; fullscreen" allowfullscreen>
</iframe>
```

### Google Maps

Replace the map placeholder in `contact.html`:

```html
<iframe
  width="100%"
  height="400"
  frameborder="0"
  style="border:0; border-radius: 16px;"
  src="https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=625+Acorn+St+Deer+Park+NY"
  allowfullscreen>
</iframe>
```

## 🎯 SEO Checklist

- [ ] All pages have unique `<title>` tags
- [ ] All pages have `<meta description>` tags (155 characters)
- [ ] All images have descriptive `alt` text
- [ ] URLs are descriptive and SEO-friendly
- [ ] Add `robots.txt` file
- [ ] Add `sitemap.xml` file
- [ ] Submit sitemap to Google Search Console
- [ ] Implement structured data (Schema.org) for business info
- [ ] Ensure fast page load times
- [ ] All links use descriptive anchor text

## 🔒 Security Notes

- All external links use `rel="noopener"` for security
- Forms should implement CSRF protection when connected to backend
- Always use HTTPS in production
- Sanitize any user inputs on the backend
- Keep any dependencies up to date

## 🚦 Performance Optimization

Current optimizations:
- CSS and JS are minification-ready
- Images should be optimized before upload
- Lazy loading can be added for images below the fold
- Consider using a CDN for static assets in production

**To further optimize:**

1. **Minify CSS and JS**
   ```bash
   # Using online tools or build tools like:
   npx terser js/main.js -o js/main.min.js
   ```

2. **Optimize images**
   - Use WebP format for modern browsers
   - Implement responsive images with `srcset`
   - Add lazy loading: `loading="lazy"` on images

3. **Enable compression**
   - Most hosting providers enable gzip/brotli automatically
   - Verify compression is working after deployment

## 📞 Support & Maintenance

### Updating Contact Information

All contact information appears in:
- Header (CTA button)
- Footer (all pages)
- Contact page
- Various CTA sections

Use find & replace to update:
- Phone: `(631) 586-2174`
- Email: `sales@mailtech.com`
- Address: `625 Acorn St., Deer Park, NY 11729 USA`

### Updating Manufacturer Links

Manufacturer URLs are in the footer of every page. Update in one footer, then copy to all pages or use a template system.

## 🎨 Converting to Other Platforms

### Framer
1. Copy the design system values into Framer variables
2. Recreate components using Framer's component system
3. Copy content from HTML pages into Framer pages
4. Use Framer's responsive breakpoint system

### WordPress
1. Choose a page builder (Elementor, Oxygen, Bricks)
2. Create a child theme with the CSS as a starting point
3. Convert pages to WordPress templates
4. Add posts for products and custom post types

### Webflow
1. Import design system into Webflow's designer
2. Rebuild component library in Webflow
3. Create CMS collections for products
4. Recreate pages using Webflow's designer

## 📄 License

This website design and code is proprietary to Mailtech.

## 🤝 Credits

Built with:
- Vanilla JavaScript (no frameworks)
- CSS3 with custom properties
- HTML5 semantic markup
- Mobile-first responsive design principles

---

**Version:** 1.0.0
**Last Updated:** January 2026
**Browser Support:** Modern browsers (Chrome, Firefox, Safari, Edge) - last 2 versions

For questions or support, contact: sales@mailtech.com
