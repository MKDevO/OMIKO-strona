# HeroSection.vue Design Modification Specification

## CRITICAL REQUIREMENTS - DO NOT DEVIATE

### Component Location
**File Path**: `/Users/milek/OMIKO-strona/src/components/home/HeroSection.vue`

---

## SECTION 1: DOM STRUCTURE PRESERVATION

### Container Hierarchy (MUST NOT CHANGE)
```
<section class="sm:px-6 lg:px-8 sm:py-12 lg:py-20 grid lg:grid-cols-2...">
  ├── <div class="relative"> <!-- LEFT COLUMN - DO NOT MODIFY -->
  └── <div class="lg:mt-0 mt-0 relative"> <!-- RIGHT COLUMN - MODIFY THIS -->
       ├── <div class="absolute -top-10 -right-10..."> <!-- Background blur - KEEP -->
       └── <div class="relative mx-auto max-w-[280px]..."> <!-- Device container -->
            ├── Device 1 (Left position)
            ├── Device 2 (Center position)
            └── Device 3 (Right position)
```

**RULE**: Left column marketing content is IMMUTABLE. Only modify right column device mockups.

---

## SECTION 2: DEVICE MOCKUP SPECIFICATIONS

### Device Type Definitions

#### MOBILE DEVICE (iPhone-style)
- **Aspect Ratio**: 9:19.5 (iPhone 14 Pro dimensions)
- **Border Radius**: `rounded-[2.5rem]` (40px equivalent)
- **Shadow**: `shadow-2xl shadow-indigo-50/60`
- **Border**: `border border-black/10` (1px solid, 10% opacity)
- **Background**: `bg-gray-50` (visible frame ONLY if needed, otherwise remove)
- **Content**: `<img>` with `object-cover` filling entire container

#### TABLET DEVICE (iPad-style)
- **Aspect Ratio**: 3:4 (iPad Pro 11" landscape) OR 4:3 (portrait)
- **Border Radius**: `rounded-[1.5rem]` (24px equivalent)
- **Shadow**: `shadow-2xl shadow-indigo-50/60`
- **Border**: `border border-black/10`
- **Background**: Remove or make transparent
- **Content**: `<img>` with `object-cover` filling entire container

#### DESKTOP DEVICE (MacBook/Laptop-style)
- **Aspect Ratio**: 16:10 (MacBook Pro dimensions)
- **Border Radius**: `rounded-[0.75rem]` (12px equivalent)
- **Shadow**: `shadow-2xl shadow-indigo-50/60`
- **Border**: `border border-black/10`
- **Background**: Remove or make transparent
- **Optional Notch**: Consider adding display notch for realism
- **Content**: `<img>` with `object-cover` filling entire container

---

## SECTION 3: POSITIONING SYSTEM

### Absolute Positioning Rules (PRESERVE EXACTLY)

#### Position 1 (Left Device)
```css
CLASS: "sm:top-16 lg:top-12 sm:-left-4 absolute top-12 left-0 -rotate-6"
TRANSFORM: rotate(-6deg)
Z-INDEX: auto (below center)
RESPONSIVE OFFSETS:
  - Mobile: top-12, left-0
  - Tablet (sm:): top-16, -left-4
  - Desktop (lg:): top-12, -left-4
```

#### Position 2 (Center Device - FRONT)
```css
CLASS: "-translate-x-1/2 z-10 absolute left-1/2"
TRANSFORM: translateX(-50%)
Z-INDEX: 10 (HIGHEST - front layer)
RESPONSIVE OFFSETS:
  - All: centered horizontally (left-1/2 + -translate-x-1/2)
```

#### Position 3 (Right Device)
```css
CLASS: "sm:top-24 lg:top-20 sm:-right-4 absolute top-20 right-0 rotate-6"
TRANSFORM: rotate(6deg)
Z-INDEX: auto (below center)
RESPONSIVE OFFSETS:
  - Mobile: top-20, right-0
  - Tablet (sm:): top-24, -right-4
  - Desktop (lg:): top-20, -right-4
```

**CRITICAL**: These positioning classes MUST remain unchanged. Only modify size/appearance within each positioned container.

---

## SECTION 4: RESPONSIVE SIZING MATRIX

### Parent Container Dimensions (DO NOT CHANGE)
```
max-w-[280px] sm:max-w-[360px] md:max-w-[440px] lg:max-w-[520px]
h-[480px] sm:h-[520px] lg:h-[560px]
```

### Device Size Specifications

#### LEFT DEVICE (Choose device type via configuration)
```
MOBILE:
  w-44 sm:w-52 lg:w-64          // Width
  h-72 sm:h-96 lg:h-[28rem]      // Height (maintains 9:19.5 ratio)

TABLET:
  w-48 sm:w-56 lg:w-64           // Width
  h-64 sm:h-80 lg:h-96           // Height (maintains 3:4 ratio)

DESKTOP:
  w-52 sm:w-64 lg:w-72           // Width
  h-32 sm:h-40 lg:h-48           // Height (maintains 16:10 ratio)
```

#### CENTER DEVICE (Choose device type via configuration)
```
MOBILE:
  w-56 sm:w-64 lg:w-72           // Width (LARGEST)
  h-[400px] sm:h-[450px] lg:h-[500px]

TABLET:
  w-60 sm:w-72 lg:w-80
  h-80 sm:h-96 lg:h-[28rem]

DESKTOP:
  w-64 sm:w-80 lg:w-96
  h-40 sm:h-48 lg:h-56
```

#### RIGHT DEVICE (Choose device type via configuration)
```
MOBILE:
  w-40 sm:w-52 lg:w-60           // Width
  h-64 sm:h-80 lg:h-96           // Height

TABLET:
  w-44 sm:w-56 lg:w-64
  h-60 sm:h-72 lg:h-80

DESKTOP:
  w-48 sm:w-60 lg:w-72
  h-28 sm:h-36 lg:h-44
```

---

## SECTION 5: IMAGE RENDERING SPECIFICATIONS

### Image Implementation (CRITICAL)

#### Structure Per Device
```vue
<div class="[DEVICE_WRAPPER_CLASSES] flex items-center justify-center p-1.5 sm:p-2">
  <div class="w-full h-full overflow-hidden rounded-[INNER_RADIUS]">
    <img
      :src="deviceImageSource"
      alt="[Device Name] Screen"
      class="w-full h-full object-cover"
    />
  </div>
</div>
```

#### CSS Classes Breakdown
1. **Wrapper DIV** (Outer container):
   - Contains device frame border
   - Padding: `p-1.5 sm:p-2` (creates thin frame effect)
   - Background: `bg-gray-50` OR transparent (test both)
   - Border: `border border-black/10`
   - Shadow: `shadow-2xl shadow-indigo-50/60`

2. **Inner DIV** (Image container):
   - `w-full h-full` (fills parent)
   - `overflow-hidden` (REQUIRED - clips image to rounded corners)
   - `rounded-[...]` (inner radius slightly smaller than outer)

3. **IMG Element**:
   - `w-full h-full` (fills container)
   - `object-cover` (REQUIRED - maintains aspect ratio, crops if needed)
   - `object-center` (optional - centers crop)

#### Border Radius Pairing
```
Outer Radius → Inner Radius
rounded-[22px] → rounded-[18px]
rounded-[24px] → rounded-[20px]
rounded-[28px] → rounded-[24px]
rounded-[32px] → rounded-[28px]
```

---

## SECTION 6: CONFIGURATION VARIANTS

### Variant A: Desktop-Tablet-Mobile (Recommended)
```
Left Device:   Desktop (MacBook)
Center Device: Tablet (iPad) - FRONT
Right Device:  Mobile (iPhone)
```

### Variant B: Mobile-Desktop-Tablet
```
Left Device:   Mobile (iPhone)
Center Device: Desktop (MacBook) - FRONT
Right Device:  Tablet (iPad)
```

### Variant C: Tablet-Mobile-Desktop
```
Left Device:   Tablet (iPad)
Center Device: Mobile (iPhone) - FRONT
Right Device:  Desktop (MacBook)
```

**Implementation**: Create three separate versions or use computed properties with a configuration variable.

---

## SECTION 7: ASSET REQUIREMENTS

### Image Sources (Current)
```vue
import wakesideRolki from '@/assets/wakeside-rolki.svg'
```

### Future Requirements (Add these)
```vue
import mobileScreen from '@/assets/mobile-screen.[format]'
import tabletScreen from '@/assets/tablet-screen.[format]'
import desktopScreen from '@/assets/desktop-screen.[format]'
```

**Image Specifications**:
- Format: SVG (preferred) or high-res PNG/WebP
- Mobile: 1170x2532px (2x resolution)
- Tablet: 1668x2388px (2x resolution)
- Desktop: 3024x1890px (2x resolution)
- Color Mode: RGB
- Compression: Optimized for web

---

## SECTION 8: ANIMATION & INTERACTION PRESERVATION

### Hover/Transform Effects (DO NOT REMOVE)
- Background blur gradient: `blur-2xl` effect
- Shadow definitions maintained
- Transform origins preserved for rotation
- Transition timing: inherited from existing

### Browser Rendering Optimization
```css
transform: translateZ(0);  /* Add for GPU acceleration */
will-change: transform;     /* Add to rotating elements */
backface-visibility: hidden; /* Prevent flicker on rotation */
```

---

## SECTION 9: TAILWIND CLASS RULES

### ALLOWED Modifications
- Width/height classes: `w-*`, `h-*`
- Border radius: `rounded-*`
- Padding: `p-*`
- Aspect ratio (if using): `aspect-*`

### FORBIDDEN Modifications
- Grid layout classes
- Positioning classes: `absolute`, `relative`, `top-*`, `left-*`, `right-*`
- Transform classes: `rotate-*`, `-translate-*`
- Z-index classes: `z-*`
- Container max-width: `max-w-*`

### Required Utility Classes
- `flex items-center justify-center` (for centering images)
- `overflow-hidden` (CRITICAL for border radius clipping)
- `object-cover` (CRITICAL for image scaling)
- `shadow-2xl shadow-indigo-50/60` (consistent shadow)
- `border border-black/10` (subtle device frame)

---

## SECTION 10: TESTING CHECKLIST

### Responsive Breakpoints (Test ALL)
- [ ] Mobile (< 640px): All devices visible, proper stacking
- [ ] Tablet (640px - 1024px): Scaled appropriately
- [ ] Desktop (> 1024px): Full-size mockups, proper overlap
- [ ] Ultra-wide (> 1440px): Center alignment maintained

### Visual Verification
- [ ] No white/background showing around images
- [ ] Border radius smooth on all corners
- [ ] Shadows casting correctly
- [ ] Rotation angles preserved (-6deg, 0deg, +6deg)
- [ ] Z-index layering: center device in front
- [ ] Images not distorted (object-cover working)
- [ ] Hover effects on left column still functional

### Cross-Browser Testing
- [ ] Chrome/Edge (Chromium)
- [ ] Safari (WebKit)
- [ ] Firefox (Gecko)

---

## SECTION 11: IMPLEMENTATION STEPS

### Step 1: Backup
```bash
cp src/components/home/HeroSection.vue src/components/home/HeroSection.vue.backup
```

### Step 2: Modify Device Containers
For each of the 3 device positions:
1. Replace inner content with simplified structure
2. Remove all nested divs except image wrapper
3. Add proper border radius pairing
4. Ensure `overflow-hidden` on image wrapper

### Step 3: Update Image Binding
Replace static `wakesideRolki` with device-specific images:
```vue
<img :src="leftDeviceImage" ... />
<img :src="centerDeviceImage" ... />
<img :src="rightDeviceImage" ... />
```

### Step 4: Apply Device-Specific Dimensions
Set width/height classes based on device type (see Section 4)

### Step 5: Test Responsive Behavior
Use browser dev tools to test all breakpoints

### Step 6: Create Variants
Duplicate implementation for Variants A, B, C (see Section 6)

---

## SECTION 12: CODE EXAMPLE (TEMPLATE)

```vue
<!-- LEFT DEVICE CONTAINER -->
<div class="sm:top-16 lg:top-12 sm:-left-4 absolute top-12 left-0 -rotate-6">
  <div class="[SIZE_CLASSES] [RADIUS_OUTER] border border-black/10 bg-gray-50 flex items-center justify-center shadow-2xl shadow-indigo-50/60 p-1.5 sm:p-2">
    <div class="w-full h-full overflow-hidden [RADIUS_INNER]">
      <img
        :src="leftDeviceImage"
        :alt="`${leftDeviceType} Screen`"
        class="w-full h-full object-cover"
      />
    </div>
  </div>
</div>

<!-- CENTER DEVICE CONTAINER (FRONT) -->
<div class="-translate-x-1/2 z-10 absolute left-1/2">
  <div class="[SIZE_CLASSES] [RADIUS_OUTER] border border-black/10 bg-gray-50 flex items-center justify-center shadow-2xl shadow-indigo-50/60 p-1.5 sm:p-2">
    <div class="w-full h-full overflow-hidden [RADIUS_INNER]">
      <img
        :src="centerDeviceImage"
        :alt="`${centerDeviceType} Screen`"
        class="w-full h-full object-cover"
      />
    </div>
  </div>
</div>

<!-- RIGHT DEVICE CONTAINER -->
<div class="sm:top-24 lg:top-20 sm:-right-4 absolute top-20 right-0 rotate-6">
  <div class="[SIZE_CLASSES] [RADIUS_OUTER] border border-black/10 bg-gray-50 flex items-center justify-center shadow-2xl shadow-indigo-50/60 p-1.5 sm:p-2">
    <div class="w-full h-full overflow-hidden [RADIUS_INNER]">
      <img
        :src="rightDeviceImage"
        :alt="`${rightDeviceType} Screen`"
        class="w-full h-full object-cover"
      />
    </div>
  </div>
</div>
```

Replace `[SIZE_CLASSES]`, `[RADIUS_OUTER]`, `[RADIUS_INNER]` with values from Sections 2 and 4.

---

## SECTION 13: SCRIPT SETUP TEMPLATE

```vue
<script setup>
import { computed } from 'vue'

// Import device screen images
import mobileScreen from '@/assets/mobile-screen.svg'
import tabletScreen from '@/assets/tablet-screen.svg'
import desktopScreen from '@/assets/desktop-screen.svg'

// Import icons (existing)
import {
  ArrowRight,
  Mail,
  ShieldCheck,
  Sparkles,
  Zap,
  Play,
} from "lucide-vue-next"

// Configuration: Choose variant A, B, or C
const variant = 'A' // A = Desktop-Tablet-Mobile

// Computed properties for device assignment
const leftDeviceImage = computed(() => {
  if (variant === 'A') return desktopScreen
  if (variant === 'B') return mobileScreen
  return tabletScreen
})

const centerDeviceImage = computed(() => {
  if (variant === 'A') return tabletScreen
  if (variant === 'B') return desktopScreen
  return mobileScreen
})

const rightDeviceImage = computed(() => {
  if (variant === 'A') return mobileScreen
  if (variant === 'B') return tabletScreen
  return desktopScreen
})

// Optional: Device type names for alt tags
const leftDeviceType = computed(() => {
  if (variant === 'A') return 'Desktop'
  if (variant === 'B') return 'Mobile'
  return 'Tablet'
})

const centerDeviceType = computed(() => {
  if (variant === 'A') return 'Tablet'
  if (variant === 'B') return 'Desktop'
  return 'Mobile'
})

const rightDeviceType = computed(() => {
  if (variant === 'A') return 'Mobile'
  if (variant === 'B') return 'Tablet'
  return 'Desktop'
})
</script>
```

---

## SECTION 14: FINAL VALIDATION RULES

### Before Committing Changes:
1. ✅ Left column (marketing content) completely untouched
2. ✅ Three device containers maintain exact positioning
3. ✅ Rotation angles preserved: -6deg, 0deg, +6deg
4. ✅ Z-index hierarchy: center device z-10 (front)
5. ✅ Images fill entire device containers (no gaps)
6. ✅ Border radius creates smooth device frame effect
7. ✅ Shadows consistent across all devices
8. ✅ Responsive sizing works at all breakpoints
9. ✅ No layout shift or overflow issues
10. ✅ Performance: No jank during scroll/resize

### Regression Testing:
- Run `npm run dev` and test locally
- Check component in both light/dark modes (if applicable)
- Verify mobile responsiveness in Chrome DevTools
- Test on actual devices if possible

---

## APPENDIX A: ASPECT RATIO REFERENCE

```
Mobile (9:19.5):   Portrait, tall and narrow
Tablet (3:4):      Portrait or landscape, square-ish
Desktop (16:10):   Landscape, wide and short
```

To calculate height from width:
```
Mobile:   height = width * (19.5/9) ≈ width * 2.167
Tablet:   height = width * (4/3) ≈ width * 1.333
Desktop:  height = width * (10/16) = width * 0.625
```

---

## APPENDIX B: TROUBLESHOOTING

### Issue: Images Distorted
**Solution**: Ensure `object-cover` class on `<img>` element

### Issue: Corners Not Rounded
**Solution**: Verify `overflow-hidden` on image wrapper div

### Issue: Gaps Around Image
**Solution**: Check `w-full h-full` on both image wrapper and img element

### Issue: Devices Not Overlapping Correctly
**Solution**: Do NOT modify z-index or positioning classes

### Issue: Poor Performance
**Solution**: Add `transform: translateZ(0)` and `will-change: transform`

---

**Document Version**: 1.0
**Last Updated**: 2025-11-26
**Author**: System Architect
**Target Agent**: Design Modification Agent

**CRITICAL REMINDER**: This is a SPECIFICATION document. Follow it exactly. Do not improvise or "improve" beyond stated requirements.
