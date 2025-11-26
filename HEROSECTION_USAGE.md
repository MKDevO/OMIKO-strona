# HeroSection Device Variants - Usage Guide

## Overview
The HeroSection component now supports **three configurable device display variants**, allowing you to showcase different combinations of mobile, tablet, and desktop screens in the hero section.

---

## Quick Start

### Switching Between Variants

**File**: `/Users/milek/OMIKO-strona/src/components/home/HeroSection.vue`

**Line 151**: Change the `VARIANT` constant:

```javascript
const VARIANT = 'A' // Change to 'A', 'B', or 'C'
```

---

## Available Variants

### **Variant A: Desktop-Tablet-Mobile** (Default)
```javascript
const VARIANT = 'A'
```

**Layout:**
- **Left Device**: Desktop (MacBook-style) - rotated -6°
- **Center Device**: Tablet (iPad-style) - front layer
- **Right Device**: Mobile (iPhone-style) - rotated +6°

**Best For**: Showcasing desktop-first applications or web platforms

---

### **Variant B: Mobile-Desktop-Tablet**
```javascript
const VARIANT = 'B'
```

**Layout:**
- **Left Device**: Mobile (iPhone-style) - rotated -6°
- **Center Device**: Desktop (MacBook-style) - front layer
- **Right Device**: Tablet (iPad-style) - rotated +6°

**Best For**: Emphasizing desktop applications with mobile support

---

### **Variant C: Tablet-Mobile-Desktop**
```javascript
const VARIANT = 'C'
```

**Layout:**
- **Left Device**: Tablet (iPad-style) - rotated -6°
- **Center Device**: Mobile (iPhone-style) - front layer
- **Right Device**: Desktop (MacBook-style) - rotated +6°

**Best For**: Mobile-first applications or apps with strong tablet presence

---

## Device Specifications

### Mobile (iPhone-style)
- **Aspect Ratio**: Portrait (9:19.5)
- **Dimensions**:
  - Mobile: 176px × 380px
  - Tablet: 208px × 450px
  - Desktop: 256px × 520px
- **Border Radius**: 2.5rem (40px)
- **Use Case**: Mobile apps, responsive web apps

### Tablet (iPad-style)
- **Aspect Ratio**: Landscape-ish (3:4 or 4:3)
- **Dimensions**:
  - Mobile: 208px × 280px
  - Tablet: 256px × 340px
  - Desktop: 288px × 380px
- **Border Radius**: 1.5rem (24px)
- **Use Case**: Tablet apps, dashboard interfaces

### Desktop (MacBook-style)
- **Aspect Ratio**: Landscape (16:10)
- **Dimensions**:
  - Mobile: 224px × 160px
  - Tablet: 288px × 200px
  - Desktop: 320px × 220px
- **Border Radius**: 0.75rem (12px)
- **Use Case**: Web applications, SaaS platforms

---

## Customizing Device Images

### Current Setup (Placeholder)
All devices currently use the same placeholder image:

```javascript
const leftDeviceImage = computed(() => wakesideRolki)
const centerDeviceImage = computed(() => wakesideRolki)
const rightDeviceImage = computed(() => wakesideRolki)
```

### Adding Custom Images

**Step 1**: Add your image assets to `/src/assets/`

```
/src/assets/
  ├── mobile-screen.png
  ├── tablet-screen.png
  └── desktop-screen.png
```

**Step 2**: Import images in the script section:

```javascript
import mobileScreen from '@/assets/mobile-screen.png'
import tabletScreen from '@/assets/tablet-screen.png'
import desktopScreen from '@/assets/desktop-screen.png'
```

**Step 3**: Update computed properties:

```javascript
const leftDeviceImage = computed(() => {
  const device = deviceConfig.value.left.type
  if (device === 'mobile') return mobileScreen
  if (device === 'tablet') return tabletScreen
  return desktopScreen
})

const centerDeviceImage = computed(() => {
  const device = deviceConfig.value.center.type
  if (device === 'mobile') return mobileScreen
  if (device === 'tablet') return tabletScreen
  return desktopScreen
})

const rightDeviceImage = computed(() => {
  const device = deviceConfig.value.right.type
  if (device === 'mobile') return mobileScreen
  if (device === 'tablet') return tabletScreen
  return desktopScreen
})
```

---

## Image Requirements

### Recommended Specifications

**Mobile Screenshots:**
- Resolution: 1170 × 2532px (2x iPhone 14 Pro)
- Aspect Ratio: 9:19.5
- Format: PNG or WebP (SVG for illustrations)

**Tablet Screenshots:**
- Resolution: 1668 × 2388px (2x iPad Pro 11")
- Aspect Ratio: Portrait or landscape
- Format: PNG or WebP (SVG for illustrations)

**Desktop Screenshots:**
- Resolution: 3024 × 1890px (2x MacBook Pro 16")
- Aspect Ratio: 16:10
- Format: PNG or WebP (SVG for illustrations)

### Image Optimization
- Use `object-cover` (already applied) - images will crop to fit
- Center important content in your screenshots
- Export at 2x resolution for retina displays
- Compress images for web (aim for < 200KB per image)

---

## Styling Customization

### Floating Effect
Devices appear "floating" with these settings:
- **Shadow**: `shadow-2xl shadow-black/20`
- **No visible border**: Removed for clean look
- **No background**: Transparent card wrapper
- **Padding**: `p-0` (image fills entire device)

### Modifying Shadows
To adjust the shadow effect, edit line 94, 118, 142:

```vue
<!-- Lighter shadow -->
'shadow-xl shadow-black/10'

<!-- Darker shadow -->
'shadow-2xl shadow-black/40'

<!-- Colored shadow (e.g., indigo) -->
'shadow-2xl shadow-indigo-500/30'
```

### Adding Device Borders
To add visible device borders (like a phone frame):

**Option 1**: Subtle border
```vue
'shadow-2xl shadow-black/20 border border-black/5'
```

**Option 2**: Defined border
```vue
'shadow-2xl shadow-black/20 border-2 border-gray-200'
```

---

## Responsive Behavior

### Breakpoints
- **Mobile** (`< 640px`): Smaller devices, tighter spacing
- **Tablet** (`640px - 1024px`): Medium devices
- **Desktop** (`> 1024px`): Full-size devices

### Testing Responsive Design
```bash
npm run dev
```

1. Open browser DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M / Cmd+Shift+M)
3. Test at different viewport sizes
4. Check rotation and overlap at each breakpoint

---

## Positioning & Layout

### Device Positions (DO NOT MODIFY)

**Left Device:**
```vue
class="sm:top-16 lg:top-12 sm:-left-4 absolute top-12 left-0 -rotate-6"
```
- Rotated -6 degrees
- Positioned top-left with responsive offsets

**Center Device:**
```vue
class="-translate-x-1/2 z-10 absolute left-1/2"
```
- Centered horizontally
- **z-10**: Front layer (always visible above others)
- No rotation

**Right Device:**
```vue
class="sm:top-24 lg:top-20 sm:-right-4 absolute top-20 right-0 rotate-6"
```
- Rotated +6 degrees
- Positioned top-right with responsive offsets

---

## Troubleshooting

### Issue: Images Look Distorted
**Solution**: Check image aspect ratio matches device type
- Mobile: Tall portrait (9:19.5)
- Tablet: Square-ish (3:4 or 4:3)
- Desktop: Wide landscape (16:10)

### Issue: Devices Overlapping Incorrectly
**Solution**: Verify z-index is preserved (center device has `z-10`)

### Issue: Images Not Filling Device
**Solution**: Ensure these classes are present:
```vue
class="w-full h-full object-cover"
```

### Issue: Corners Not Rounded
**Solution**: Verify `overflow-hidden` on image wrapper:
```vue
class="w-full h-full overflow-hidden"
```

### Issue: Devices Too Large/Small
**Solution**: Adjust wrapper dimensions in `getDeviceClasses()`:
```javascript
mobile: {
  wrapper: 'w-44 sm:w-52 lg:w-64 h-[380px] sm:h-[450px] lg:h-[520px]',
  // Increase/decrease w-* and h-* values
}
```

---

## Performance Tips

1. **Optimize Images**: Use WebP format with < 200KB file size
2. **Lazy Loading**: Consider adding `loading="lazy"` to img tags
3. **Preload Hero Images**: Add to `<head>` for faster LCP:
   ```html
   <link rel="preload" as="image" href="/assets/mobile-screen.png">
   ```

---

## Testing Checklist

Before deploying:
- [ ] Test all 3 variants (A, B, C)
- [ ] Verify images load correctly for each device
- [ ] Check responsive behavior on mobile (< 640px)
- [ ] Check responsive behavior on tablet (640-1024px)
- [ ] Check responsive behavior on desktop (> 1024px)
- [ ] Verify shadows appear correctly
- [ ] Confirm devices overlap properly (center in front)
- [ ] Test rotation angles (-6°, 0°, +6°)
- [ ] Validate alt text is descriptive
- [ ] Check image file sizes (optimize if > 200KB)

---

## Example: Full Custom Implementation

```vue
<script setup>
import { computed } from 'vue'

// Import custom device images
import mobileApp from '@/assets/screenshots/mobile-app.png'
import tabletDash from '@/assets/screenshots/tablet-dashboard.png'
import desktopWeb from '@/assets/screenshots/desktop-website.png'

// Choose variant
const VARIANT = 'A' // Desktop-Tablet-Mobile

// Device configuration
const deviceConfig = computed(() => {
  const configs = {
    A: {
      left: { type: 'desktop', name: 'Desktop', img: desktopWeb },
      center: { type: 'tablet', name: 'Tablet', img: tabletDash },
      right: { type: 'mobile', name: 'Mobile', img: mobileApp }
    },
    // B and C configs...
  }
  return configs[VARIANT]
})

// Image sources
const leftDeviceImage = computed(() => deviceConfig.value.left.img)
const centerDeviceImage = computed(() => deviceConfig.value.center.img)
const rightDeviceImage = computed(() => deviceConfig.value.right.img)
</script>
```

---

## Next Steps

1. **Choose your variant**: Set `VARIANT` to 'A', 'B', or 'C'
2. **Add real images**: Replace `wakesideRolki` with actual screenshots
3. **Test responsiveness**: Verify at all breakpoints
4. **Optimize**: Compress images for production
5. **Deploy**: Push changes and test on live site

---

**Questions?** Refer to `HEROSECTION_DESIGN_SPEC.md` for technical implementation details.

**Last Updated**: 2025-11-26
