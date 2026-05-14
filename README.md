# A&P GROUP Company Website

A modern, responsive company website for A&P GROUP - Agricultural & Industrial Solutions.

## 📁 Project Structure

```
website/
├── index.html          # Main website file
├── css/
│   └── style.css       # Main stylesheet with color scheme
├── js/
│   └── script.js       # Interactive functionality
└── images/
    ├── logo.jpeg       # Company logo
    └── p1-p9.jpeg      # Project/product images
```

## 🎨 Color Scheme

- **Primary Green**: #2d5016 (Forest Green - symbolizing agriculture)
- **Secondary Green**: #4a7c3b (Lighter green)
- **Accent Blue**: #2c5aa0 (Professional blue - symbolizing industry)
- **Light Green Background**: #e8f5e9 (Soft green for backgrounds)
- **Dark Background**: #1a1a1a (Footer)

Colors are inspired by your company's agricultural and industrial operations.

## 🚀 Getting Started

### Option 1: Using Python (Recommended)

```bash
cd website
python -m http.server 8000
```

Then open: `http://localhost:8000`

### Option 2: Using Node.js

```bash
npx http-server website -p 8000
```

Then open: `http://localhost:8000`

### Option 3: Using Live Server (VS Code)

Install the "Live Server" extension in VS Code, right-click on index.html, and select "Open with Live Server".

## 📝 Customization Guide

### 1. Update Company Information

Edit `index.html`:
- Change phone number in Contact section
- Update email address
- Add your actual business address
- Modify company description in About section

### 2. Replace Images

All images should be placed in the `images/` folder:
- `logo.jpeg` - Your company logo (currently displayed in nav and hero)
- `p1.jpeg` to `p9.jpeg` - Project/product photos (currently in gallery)

The images are optimized for different sections:
- Hero: p2.jpeg
- About: p1.jpeg
- Gallery: p1-p9.jpeg (all photos)

### 3. Update Colors

To change the color scheme, edit the CSS variables in `css/style.css`:

```css
:root {
    --primary-color: #2d5016;        /* Main brand color */
    --secondary-color: #4a7c3b;      /* Secondary color */
    --accent-color: #2c5aa0;         /* Accent/highlight color */
    --light-green: #e8f5e9;          /* Light background */
    --dark-bg: #1a1a1a;              /* Footer background */
}
```

### 4. Add Your Organization Structure

In `index.html`, find the Organization section and update:
- Department names
- Reporting structure
- Team descriptions

### 5. Customize Services

Update the 6 service cards in the Services section with your actual services.

### 6. Update Social Links

In the footer, update social media links:

```html
<a href="https://facebook.com/yourpage"><i class="fab fa-facebook"></i></a>
<a href="https://twitter.com/yourprofile"><i class="fab fa-twitter"></i></a>
```

## 📱 Features

✅ Fully Responsive Design (Mobile, Tablet, Desktop)
✅ Modern Color Scheme Matching Your Brand
✅ Smooth Scroll Navigation
✅ Interactive Gallery with Image Preview
✅ Contact Form
✅ Organization Chart Display
✅ Service Cards with Icons
✅ Mobile Menu (Hamburger)
✅ Sticky Navigation Bar
✅ Hover Effects & Animations
✅ SEO-Friendly HTML Structure
✅ Fast Loading Performance

## 📞 Contact Form

The contact form currently shows a success message. To make it functional:

1. **Option A: Backend Processing**
   - Set up a backend server (Node.js, Python, PHP)
   - Update form action and method
   - Process submissions to email or database

2. **Option B: Email Service**
   - Integrate with EmailJS or similar service
   - Update the JavaScript to send emails directly

3. **Option C: Form Service**
   - Use Formspree.io, Basin, or similar
   - Update form action to their endpoint

## 🔧 Technical Details

- **HTML5**: Semantic markup for better SEO
- **CSS3**: Modern flexbox and grid layouts
- **JavaScript**: Vanilla JS (no dependencies)
- **Icons**: Font Awesome 6.4.0 (CDN)
- **Responsive**: Mobile-first approach

## 📊 Browser Support

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile Browsers

## 🔐 Deployment

### Deploy to GitHub Pages
1. Create a GitHub repository
2. Push the website folder
3. Enable GitHub Pages in Settings

### Deploy to Web Host
1. Upload the website folder via FTP
2. Update any absolute paths if needed
3. Test all functionality

### Deploy to Netlify/Vercel
1. Connect your Git repository
2. Set build command (if needed): none
3. Deploy!

## 📧 Support

For inquiries, update the contact information in the Contact section.

## 📄 License

This website is customized for A&P GROUP. All rights reserved.

---

**Last Updated**: 2024
**Version**: 1.0
