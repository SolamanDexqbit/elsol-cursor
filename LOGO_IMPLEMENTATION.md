# Logo Implementation Guide

## Logo Placement

The El Sol Energy Solutions UK logo has been implemented in the following locations:

### 1. Desktop Navigation Bar (`Nav.tsx`)
**Location**: Top-left corner of the navbar
**Implementation**:
```tsx
<Link href="/" className="flex items-center space-x-3">
  <img 
    src="/images/logo.png" 
    alt="El Sol Energy Solutions UK" 
    className="h-12 w-auto"
  />
  <div className="hidden lg:block">
    <div className="text-lg font-bold text-dark leading-tight">
      El Sol Energy Solutions UK
    </div>
    <div className="text-xs text-gray-600">
      Smarter Energy. Sustainable Future.
    </div>
  </div>
</Link>
```

**Features**:
- Logo height: 48px (h-12)
- Auto width to maintain aspect ratio
- Company name and tagline shown on desktop (hidden on mobile/tablet)
- Clickable - links to homepage

### 2. Mobile Navigation (`MobileNav.tsx`)
**Location**: Top of mobile slide-out menu
**Implementation**:
```tsx
<div className="flex items-center space-x-2">
  <img 
    src="/images/logo.png" 
    alt="El Sol Energy Solutions UK" 
    className="h-10 w-auto"
  />
  <span className="text-lg font-bold text-dark">El Sol</span>
</div>
```

**Features**:
- Logo height: 40px (h-10) - slightly smaller for mobile
- Shortened company name ("El Sol") for space efficiency
- Positioned next to close button

### 3. Footer (`Footer.tsx`)
**Location**: Top of footer section
**Implementation**:
```tsx
<div className="flex items-center justify-center lg:justify-start space-x-3 mb-4">
  <img 
    src="/images/logo.png" 
    alt="El Sol Energy Solutions UK" 
    className="h-16 w-auto"
  />
  <div>
    <div className="text-2xl font-bold text-primary">
      El Sol Energy Solutions UK
    </div>
    <div className="text-sm text-gray-400">
      Smarter Energy. Sustainable Future.
    </div>
  </div>
</div>
```

**Features**:
- Logo height: 64px (h-16) - larger for footer prominence
- Full company name and tagline in brand colors
- Centered on mobile, left-aligned on desktop
- Company description below

## Logo File Requirements

### Expected File Location
```
public/images/logo.png
```

### Supported Formats
The implementation will work with any of these formats:
- `logo.png` (recommended for transparency)
- `logo.jpg` / `logo.jpeg`
- `logo.svg` (best for scalability)
- `logo.webp`

### Recommended Specifications
- **Format**: PNG with transparent background
- **Minimum size**: 300px width (to support retina displays)
- **Aspect ratio**: Maintain original logo proportions
- **File size**: Optimize to under 100KB for fast loading
- **Colors**: Should work well on:
  - White background (navbar)
  - Dark background (footer)

## Alternative Logos (Optional)

If you have different logo versions, you can implement:

### 1. Light/Dark Variants
```tsx
{/* For dark backgrounds */}
<img src="/images/logo-light.png" alt="..." />

{/* For light backgrounds */}
<img src="/images/logo-dark.png" alt="..." />
```

### 2. Icon-Only Version
For mobile or compact spaces:
```tsx
<img src="/images/logo-icon.png" alt="..." className="h-8 w-8" />
```

### 3. Full Horizontal Logo
For hero sections or large displays:
```tsx
<img src="/images/logo-full.png" alt="..." className="h-24 w-auto" />
```

## Responsive Behavior

### Desktop (1024px+)
- Full logo with company name and tagline
- Logo height: 48px in navbar, 64px in footer

### Tablet (768px - 1023px)
- Logo only in navbar (no text)
- Logo height: 48px

### Mobile (< 768px)
- Logo only in navbar
- Logo height: 48px
- Abbreviated text in mobile menu (40px)

## Optimization Tips

1. **Use Next.js Image component** (optional but recommended):
```tsx
import Image from 'next/image';

<Image 
  src="/images/logo.png"
  alt="El Sol Energy Solutions UK"
  width={200}
  height={48}
  priority
/>
```

2. **Preload logo** for faster initial load:
```html
<!-- Add to layout.tsx or _document.tsx -->
<link rel="preload" href="/images/logo.png" as="image" />
```

3. **Provide multiple formats**:
```html
<picture>
  <source srcset="/images/logo.webp" type="image/webp" />
  <source srcset="/images/logo.png" type="image/png" />
  <img src="/images/logo.png" alt="..." />
</picture>
```

## Accessibility

- ✅ Alt text provided: "El Sol Energy Solutions UK"
- ✅ Logo is wrapped in link to homepage
- ✅ Maintains aspect ratio (w-auto)
- ✅ High contrast on all backgrounds

## Color Considerations

The logo should work well with:
- **Navbar**: White background (#FFFFFF)
- **Footer**: Dark purple-navy background (#1E1B4B)
- **Hover states**: Primary green (#00E676)

If your logo doesn't have good contrast on these backgrounds, consider:
1. Adding a subtle shadow/glow effect
2. Using different logo variants for light/dark backgrounds
3. Adjusting the background colors in the components

## Testing Checklist

- [ ] Logo displays correctly on homepage
- [ ] Logo is clickable and redirects to homepage
- [ ] Logo maintains aspect ratio on all screen sizes
- [ ] Logo loads quickly (check file size)
- [ ] Logo has good contrast on navbar (white bg)
- [ ] Logo has good contrast on footer (dark bg)
- [ ] Mobile menu logo displays correctly
- [ ] Logo appears on all pages (via layout)
- [ ] Alt text is descriptive for accessibility
- [ ] Logo scales properly on retina displays



