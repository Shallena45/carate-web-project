# Hero Banner Image Options

## Current Image
**URL**: `https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80`
**Description**: Elegant blue sapphire pendant with diamond accents on white background
**Style**: Soft, elegant, luxury jewelry piece
**Colors**: Blue sapphire, white gold/platinum, white background

## Alternative Gold & White Jewelry Images from Unsplash

### Option 1: Gold Pearl Necklace
**URL**: `https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80`
**Description**: Luxurious gold necklace with pearls
**Style**: Classic, elegant, warm gold tones
**Best For**: Highlighting gold jewelry collection

### Option 2: Diamond Ring Close-up
**URL**: `https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80`
**Description**: Brilliant diamond solitaire ring
**Style**: Sparkling, luxury, engagement-focused
**Best For**: Emphasizing diamond collection

### Option 3: Gold Jewelry Flat Lay
**URL**: `https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80`
**Description**: Multiple gold jewelry pieces arranged elegantly
**Style**: Modern, minimalist, soft lighting
**Best For**: Showcasing variety of products

### Option 4: Elegant Gold Necklace
**URL**: `https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=800&q=80`
**Description**: Delicate gold chain necklace on white
**Style**: Minimalist, elegant, soft gold
**Best For**: Modern, understated luxury

### Option 5: Gold Ring with Gemstone
**URL**: `https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=80`
**Description**: Rose gold band with soft lighting
**Style**: Warm, romantic, elegant
**Best For**: Wedding/engagement focus

### Option 6: White Gold Jewelry Set
**URL**: `https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80`
**Description**: Silver/white gold hoop earrings
**Style**: Modern, sleek, minimalist
**Best For**: Contemporary jewelry collection

### Option 7: Luxury Gold Bracelet
**URL**: `https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&q=80`
**Description**: Elegant gold chain bracelet
**Style**: Delicate, feminine, luxury
**Best For**: Highlighting bracelet collection

### Option 8: Diamond Stud Earrings
**URL**: `https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&q=80`
**Description**: Classic diamond stud earrings
**Style**: Timeless, elegant, sparkling
**Best For**: Classic jewelry emphasis

## How to Change the Hero Image

1. Open `carate-project/src/pages/Home.jsx`
2. Find the hero-image section (around line 50)
3. Replace the `src` attribute with your chosen URL:

```jsx
<img 
  src="YOUR_CHOSEN_URL_HERE" 
  alt="Elegant Gold Jewelry Collection" 
  className="hero-jewelry-image"
/>
```

## Image Specifications

- **Format**: JPEG/WebP (Unsplash auto-optimizes)
- **Recommended Width**: 800px (Unsplash parameter: `?w=800`)
- **Quality**: 80 (Unsplash parameter: `&q=80`)
- **Aspect Ratio**: Portrait or square works best
- **Style**: Clean background, good lighting, high-quality product photography

## Unsplash URL Parameters

You can customize Unsplash images with URL parameters:

- `?w=800` - Set width to 800px
- `&h=600` - Set height to 600px
- `&q=80` - Set quality to 80%
- `&fit=crop` - Crop to fit dimensions
- `&crop=center` - Center crop

Example:
```
https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=600&q=80&fit=crop&crop=center
```

## Current Hero Styling

The hero image has the following CSS styling:
- **Border Radius**: 20px (rounded corners)
- **Shadow**: Soft pink shadow (rgba(255, 182, 193, 0.4))
- **Max Width**: 500px
- **Hover Effect**: Scales to 1.05x with gold shadow
- **Animation**: Fades in from right

## Tips for Best Results

1. **Choose images with**:
   - Clean, uncluttered backgrounds (white or soft colors)
   - Good lighting that highlights the jewelry
   - High resolution and sharp focus
   - Complementary colors (gold, white, soft pink)

2. **Avoid images with**:
   - Busy backgrounds
   - Poor lighting or shadows
   - Low resolution
   - Distracting elements

3. **Color Harmony**:
   - Your site uses soft pink (#FFE5EC, #FFC2D4) and gold (#D4AF37, #F4E4C1)
   - Choose images that complement these colors
   - White backgrounds work best

## License Information

All Unsplash images are:
- Free to use
- No attribution required (but appreciated)
- Can be used for commercial purposes
- High quality and professionally shot

**Unsplash License**: https://unsplash.com/license
