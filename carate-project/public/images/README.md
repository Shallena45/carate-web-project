# 📸 CARATÉ Images Folder Structure

This folder contains all images for the CARATÉ jewelry website.

## 📁 Folder Organization

### `/hero/`
**Purpose**: Hero section/banner images for the homepage
**Recommended Size**: 1200x800px or larger
**Format**: JPG, PNG, WebP

**Current Images Needed:**
- `hero-jewelry.jpg` - Main hero banner image (pearl necklace)

---

### `/banners/`
**Purpose**: Category banners, promotional banners
**Recommended Size**: 1920x600px
**Format**: JPG, PNG

**Examples:**
- `category-rings.jpg`
- `category-necklaces.jpg`
- `promo-banner.jpg`

---

### `/products/`
**Purpose**: Product images for jewelry items
**Recommended Size**: 800x800px (square)
**Format**: JPG, PNG

**Examples:**
- `diamond-ring-001.jpg`
- `gold-necklace-002.jpg`
- `pearl-earrings-003.jpg`

---

## 🎯 How to Add Images

### Step 1: Save Your Image
1. Save the image file in the appropriate folder
2. Use descriptive, lowercase names with hyphens
3. Example: `pearl-diamond-necklace.jpg`

### Step 2: Use in Code
```jsx
// For hero images
<img src="/images/hero/hero-jewelry.jpg" alt="Jewelry" />

// For banners
<img src="/images/banners/promo-banner.jpg" alt="Promotion" />

// For products
<img src="/images/products/diamond-ring-001.jpg" alt="Diamond Ring" />
```

---

## ✅ Image Best Practices

1. **Optimize images** before uploading (use TinyPNG, ImageOptim)
2. **Use descriptive names** (not IMG_001.jpg)
3. **Keep file sizes under 500KB** for web performance
4. **Use WebP format** when possible for better compression
5. **Maintain aspect ratios** for consistency

---

## 📝 Current Image Requirements

### Hero Section (PRIORITY)
- [ ] `hero-jewelry.jpg` - Pearl necklace image (save the image you shared here)

### Products (Optional - currently using Unsplash)
- [ ] Product images for 8 jewelry items

### Banners (Optional)
- [ ] Category banners for Rings, Necklaces, Earrings, Bracelets

---

## 🚀 Quick Start

**To add the hero image you shared:**
1. Save the pearl necklace image as: `public/images/hero/hero-jewelry.jpg`
2. The website will automatically use it!

**File path should be:**
```
carate-project/
  └── public/
      └── images/
          └── hero/
              └── hero-jewelry.jpg  ← Save your image here
```

---

**Need help?** The image paths are already configured in the code!
