# Generationally Handmade Website

A professional e-commerce website for Bryleigh Hinrichs' handmade crochet business, featuring a warm, artisanal aesthetic inspired by the business logo.

## Overview

Generationally Handmade is a fully-featured e-commerce website that includes:
- **Home Page** - Hero section, featured products, about preview, vendor shows, and newsletter signup
- **Shop** - Product gallery with category filtering and shopping cart
- **Custom Orders** - Detailed form for requesting custom crochet items
- **About** - Bryleigh's story and business values
- **Vendor Shows** - Calendar of upcoming craft fairs and markets
- **Blog** - Articles, tips, and updates
- **Contact** - Contact form and business information

## Technology Stack

- **HTML5/CSS3/JavaScript** - Modern, semantic, responsive design
- **Snipcart** - Shopping cart and checkout solution
- **Formspree** - Form submission handling
- **Google Fonts** - Playfair Display & Lato typography

## Quick Start

### 1. Clone or Download
Download this repository to your local machine or web server.

### 2. Set Up Third-Party Services

#### Snipcart (Shopping Cart)
1. Sign up for a free account at [snipcart.com](https://snipcart.com)
2. Get your **Public API Key** from the Snipcart dashboard
3. Replace `YOUR_SNIPCART_API_KEY` in **all HTML files** with your actual API key
   - Find and replace in: `index.html`, `shop.html`, `custom-orders.html`, `about.html`, `contact.html`, `vendor-shows.html`, `blog.html`, and `blog/welcome-post.html`
4. Set up Stripe or PayPal payment processing in your Snipcart dashboard

#### Formspree (Contact Forms)
1. Sign up for a free account at [formspree.io](https://formspree.io)
2. Create a new form for each of the following:
   - Custom orders form
   - Contact form
   - Newsletter signup form
3. Replace `YOUR_FORM_ID` in the following files with your Formspree form IDs:
   - `custom-orders.html` - Custom order form
   - `contact.html` - Contact form
   - `index.html` - Newsletter form (footer)
   - `blog.html` - Newsletter form

### 3. Add Your Content

#### Logo
- Save your logo image as `images/logo.png`
- Create a favicon: `images/favicon.png` (32x32px or larger)

#### Product Photos
Add your product images to the `images/products/` folder and update the image paths in:
- `index.html` (featured products)
- `shop.html` (all products)

#### About Page Photos
- Add a portrait photo: `images/bryleigh-portrait.jpg`
- Add about preview image: `images/about-preview.jpg`

#### Blog Photos
Add blog images to `images/blog/` folder

#### Custom Work Gallery
Add custom work examples to `images/custom/` folder for the custom orders page

### 4. Update Products

To add or edit products in `shop.html`, use the Snipcart data attributes:

```html
<button
    class="btn btn-small snipcart-add-item"
    data-item-id="unique-product-id"
    data-item-price="65.00"
    data-item-url="/shop.html"
    data-item-description="Product description"
    data-item-image="images/products/product-image.jpg"
    data-item-name="Product Name"
    data-item-categories="category-name">
    Add to Cart
</button>
```

### 5. Configure Email Marketing (Optional)

To enable newsletter signup:
1. Sign up for [Mailchimp](https://mailchimp.com) or [ConvertKit](https://convertkit.com)
2. Update the newsletter form action URLs in:
   - `index.html`
   - `blog.html`

### 6. Social Media Links

Update social media links in all footer sections:
- Replace `https://www.facebook.com` with your Facebook page URL
- Replace `https://www.instagram.com` with your Instagram profile URL

### 7. Update Business Information

Update the following information throughout the site:
- Email: `bryleigh@genorationallyhandmade.com`
- Address: `320 S 12th St, Geneva, NE`
- Phone number (if adding)
- Social media handles

## Deployment

### Option 1: Netlify (Recommended)
1. Sign up for a free account at [netlify.com](https://www.netlify.com)
2. Connect your Git repository or drag-and-drop your site folder
3. Configure custom domain: `genorationallyhandmade.com`
4. Enable HTTPS (automatic with Netlify)

### Option 2: Vercel
1. Sign up at [vercel.com](https://vercel.com)
2. Import your project
3. Configure custom domain
4. Deploy

### Option 3: Traditional Web Hosting
1. Upload all files via FTP to your web hosting account
2. Ensure the domain points to your hosting
3. Set up SSL certificate (usually provided by host)

## File Structure

```
genorationallyhandmade.com/
├── index.html                 # Home page
├── shop.html                  # Product gallery
├── custom-orders.html         # Custom order form
├── about.html                 # About page
├── vendor-shows.html          # Event calendar
├── blog.html                  # Blog index
├── contact.html               # Contact page
├── css/
│   └── styles.css            # Main stylesheet
├── js/
│   └── main.js               # JavaScript for navigation and interactions
├── images/
│   ├── logo.png              # Business logo
│   ├── favicon.png           # Site favicon
│   ├── hero/                 # Homepage hero images
│   ├── products/             # Product photos
│   ├── blog/                 # Blog post images
│   └── custom/               # Custom work examples
├── blog/
│   └── welcome-post.html     # Sample blog post
└── README.md                 # This file
```

## Color Palette

The site uses colors inspired by the business logo:

- **Primary (Warm Brown):** `#8B6F47`
- **Secondary (Peach/Coral):** `#E89F7D`
- **Accent (Cream/Beige):** `#F5EFE7`
- **Text (Dark Brown):** `#4A3728`
- **Background (Off-white):** `#FAF8F5`

## Responsive Design

The site is fully responsive with breakpoints at:
- **Mobile:** 480px and below
- **Tablet:** 768px and below
- **Desktop:** 1024px and above

## Browser Support

The website supports all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Maintenance

### Adding New Products
1. Take high-quality product photos
2. Add images to `images/products/` folder
3. Copy an existing product card in `shop.html`
4. Update the product information and Snipcart data attributes
5. Choose appropriate category for filtering

### Adding Blog Posts
1. Create a new HTML file in the `blog/` folder
2. Copy the structure from `blog/welcome-post.html`
3. Update content, title, meta tags, and images
4. Add a blog card to `blog.html` linking to your new post

### Updating Vendor Shows
1. Edit `vendor-shows.html`
2. Add new events to the "Upcoming Events" section
3. Move past events to the "Past Events" section

### Managing Orders
- View orders in your Snipcart dashboard
- Custom order requests come via email through Formspree
- Contact form submissions arrive via email

## SEO Optimization

The site includes:
- Semantic HTML5 markup
- Meta descriptions on all pages
- Open Graph tags for social sharing
- Alt text for images
- Proper heading hierarchy
- Fast loading performance

To improve SEO:
1. Submit sitemap to Google Search Console
2. Claim business on Google My Business
3. Add structured data (Schema.org) for products
4. Optimize images (compress, use WebP format)
5. Create more blog content regularly

## Support & Questions

For questions about:
- **Website functionality:** Contact your developer
- **Snipcart:** Visit [snipcart.com/support](https://snipcart.com/support)
- **Formspree:** Visit [formspree.io/help](https://formspree.io/help)

## License

This website is proprietary and created for Generationally Handmade by Bryleigh Hinrichs.

## Credits

- **Design & Development:** Custom built for Generationally Handmade
- **Fonts:** Google Fonts (Playfair Display, Lato)
- **Icons:** SVG icons (inline)
- **Shopping Cart:** Snipcart
- **Forms:** Formspree

---

**Website:** [genorationallyhandmade.com](https://genorationallyhandmade.com)
**Business Owner:** Bryleigh Hinrichs
**Location:** 320 S 12th St, Geneva, NE
**Email:** bryleigh@genorationallyhandmade.com

*Built with love, just like every handcrafted item.*
