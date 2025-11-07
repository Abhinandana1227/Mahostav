# How to Add the Mahotsav Background Image

## Quick Steps:

1. **Save the Mahotsav image** (the one with the purple background and pink lotus) as `background.jpg`

2. **Place it in the `public` folder** of this project:
   ```
   mahosthav-main/public/background.jpg
   ```

3. **Uncomment line 43 in `src/index.css`**:
   - Open `src/index.css`
   - Find line 43: `/* body { background: url('/background.jpg') center/cover fixed !important; } */`
   - Remove the `/*` and `*/` to make it active:
   ```css
   body { background: url('/background.jpg') center/cover fixed !important; }
   ```

4. **Save and refresh** - The image will appear as the background!

## Current Theme Colors

The website now uses colors matching the Mahotsav image:
- **Deep Purple Background**: `#2d1b4e` to `#1a0f2e`
- **Pink Lotus**: `#e91e8c`
- **Golden Text**: `#ffd24a` (matching the MAHOTSAV title)
- **Light Pink Accents**: `#ff6bb5`

All cards, buttons, and effects now use these colors!
