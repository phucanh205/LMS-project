# Design Guidelines: Class Management Web Application

## Design Approach
**Reference-Based Design** inspired by modern SaaS applications (Notion, Linear, Dropbox) with playful educational aesthetics. The design balances professional functionality with approachable, friendly visuals through illustrations and clean layouts.

## Typography Hierarchy

**Font Stack:**
- Primary: Inter or similar modern sans-serif via Google Fonts CDN
- Fallback: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif

**Type Scale:**
- Hero/Primary Headings: 32px (2xl), weight 700
- Section Headings: 24px (xl), weight 600
- Subsection/Card Titles: 18px (lg), weight 600
- Body Text: 16px (base), weight 400
- Secondary/Helper Text: 14px (sm), weight 400
- Micro Copy/Labels: 12px (xs), weight 500

## Layout System

**Spacing Primitives:**
Standardize on Tailwind units: **2, 4, 6, 8, 12, 16** for consistent rhythm
- Micro spacing: p-2, gap-2 (8px)
- Standard spacing: p-4, m-4, gap-4 (16px)
- Section spacing: p-6, py-8 (24px, 32px)
- Large gaps: gap-12, py-16 (48px, 64px)

**Grid Structure:**
- Two-column split for authentication pages (40% left sidebar, 60% main content)
- Left sidebar: Fixed or sticky with illustration carousel
- Main content: Centered form containers with max-w-md (448px)
- Dashboard: Standard app layout with optional sidebar navigation

**Container Constraints:**
- Form containers: max-w-md (448px) centered
- Content areas: max-w-4xl (896px) for readability
- Full-width sections: w-full with inner constraints

## Component Library

### Authentication Pages Layout
**Left Sidebar (40% width):**
- Full-height fixed section
- Vertical centering for content
- Carousel/slideshow of 3-4 illustration panels
- Each panel: Illustration + headline + tagline
- Navigation dots at bottom
- Auto-rotate every 5 seconds with smooth transitions

**Right Content Area (60% width):**
- Vertically centered form container
- Logo at top
- Form title (h1 size)
- Descriptive subtitle when applicable
- Form fields with consistent spacing (gap-6)
- Action buttons
- Alternative actions/links at bottom

### Form Components

**Input Fields:**
- Height: h-12 (48px) for comfortable touch targets
- Padding: px-4 py-3
- Border radius: rounded-lg (8px)
- Label above input: font-medium, mb-2
- Icon support (left or right positioned, 20px size)
- Clear focus states with ring utilities
- Helper text below: text-sm, mt-1

**Password Fields:**
- Toggle visibility icon (eye/eye-slash) positioned right
- Strength indicator for password creation (4-bar visual)
- Requirements checklist for new passwords

**Verification Code Input:**
- 4 individual boxes, square aspect ratio
- Each box: w-14 h-14 (56px)
- Center-aligned single character
- Auto-focus progression
- Clear visual separation with gap-3

**Buttons:**
- Primary: h-12, px-6, rounded-lg, font-semibold
- Full-width for main actions (w-full)
- Icon + text combinations where appropriate
- Disabled states clearly differentiated
- Loading states with spinner

**Google OAuth Button:**
- Height: h-12
- Google icon (24px) + "Continue with Google" text
- Outlined style with subtle border
- Full-width to match primary buttons

**Checkboxes:**
- Custom styled, 20px square
- Rounded corners (rounded-md)
- Label text wraps naturally, aligned top
- Clickable label area

### Dashboard Components

**Navigation:**
- Top bar: Fixed, h-16, shadow-sm
- Logo left, user menu right
- Optional search bar centered
- Mobile: Hamburger menu for collapsed navigation

**Class Cards:**
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Card: rounded-xl, shadow-sm, p-6
- Hover elevation increase
- Thumbnail/icon at top
- Title, metadata, action buttons

**Data Tables:**
- Sticky header row
- Alternating row backgrounds for scannability
- Action buttons/dropdowns in final column
- Responsive: Cards on mobile, table on desktop

### Modal/Dialog Patterns

**Welcome Back Modal:**
- Centered overlay with backdrop blur
- Container: max-w-lg, rounded-2xl
- Illustration at top (120-160px height)
- Headline + message
- Primary CTA button
- Close icon top-right

**Confirmation Dialogs:**
- Smaller containers (max-w-sm)
- Icon (success/warning/error) centered
- Clear action buttons (Cancel + Confirm)

## Illustrations & Images

**Illustration Style:**
- Playful, abstract geometric characters
- Friendly, educational themes (books, graduation caps, students)
- Consistent style across all screens
- Positioned in left sidebar for auth flows

**Image Specifications:**
- Auth sidebar illustrations: 300-400px width, varied heights
- Dashboard thumbnails: 16:9 or 1:1 aspect ratio
- Profile pictures: Circular, 40-48px standard, 96px large
- Use placeholder services initially (Lorem Picsum, Unsplash)

**Image Locations:**
- Left sidebar: 3-4 rotating educational illustrations
- Dashboard: Class thumbnails in grid cards
- Empty states: Centered illustration with message

## Accessibility Standards

- Minimum touch target: 44x44px (use h-12 for interactive elements)
- Form labels always visible, not placeholder-only
- ARIA labels for icon-only buttons
- Keyboard navigation fully supported (tab order, focus rings)
- Error states with clear messaging and icons
- Success confirmations with visual feedback

## Responsive Breakpoints

- Mobile (sm: 640px): Single column, full-width cards, stacked navigation
- Tablet (md: 768px): Two-column grids, condensed spacing
- Desktop (lg: 1024px): Three-column grids, full sidebar
- Large (xl: 1280px): Max content width constraints

## Animation Guidelines

**Use Sparingly:**
- Page transitions: Fade in/slide (duration-200)
- Modal entry/exit: Scale + fade (duration-300)
- Form submission: Button loading state
- Carousel slides: Smooth cross-fade (duration-500)

**Avoid:**
- Excessive hover effects beyond simple color changes
- Parallax scrolling
- Distracting background animations
- Auto-playing videos

## Content Strategy

- Clear, concise microcopy
- Error messages: Specific and actionable
- Success messages: Encouraging and brief
- Empty states: Helpful with clear next action
- Vietnamese language support where indicated in designs

This design system creates a professional yet approachable educational platform that prioritizes usability while maintaining visual appeal through strategic use of illustrations and clean component design.