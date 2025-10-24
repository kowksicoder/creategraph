# CreatorsGraph - DeFiLlama-Style Analytics Dashboard Design Guidelines

## Design Approach: Reference-Based (DeFiLlama Pattern)

Drawing directly from DeFiLlama's proven analytics interface, optimized for dense data presentation with clean, scannable layouts. This approach prioritizes information density, rapid data scanning, and multi-metric comparison over visual flair.

## Typography System

**Font Families:**
- Primary: Inter (via Google Fonts CDN)
- Monospace: JetBrains Mono (for numerical data, addresses, percentages)

**Hierarchy:**
- Page Titles: text-2xl to text-3xl, font-semibold
- Section Headers: text-xl, font-semibold
- Card Titles: text-lg, font-medium
- Metrics/Numbers: text-2xl to text-4xl, font-bold (monospace for precision)
- Body Text: text-sm to text-base
- Table Headers: text-xs, font-medium, uppercase tracking-wide
- Table Data: text-sm, font-normal
- Micro Stats: text-xs

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, and 8 consistently
- Component padding: p-4 to p-6
- Section spacing: gap-6 to gap-8
- Card margins: m-4
- Table cell padding: px-4 py-3

**Grid Structure:**
- Main container: max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8
- Dashboard cards: 3-column grid on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Metrics overview: 4-column grid (grid-cols-2 lg:grid-cols-4)
- Creator rankings table: Full-width with horizontal scroll on mobile

## Core Components

### 1. Navigation Header
**Structure:**
- Fixed top navigation with logo left, search center, theme toggle + wallet connect right
- Secondary navigation bar with platform filters (Ethereum, Solana, Base, Polygon, etc.)
- Horizontal scrollable chain pills with active state indicators
- Height: h-16 for primary nav, h-12 for secondary filters

### 2. Metrics Dashboard (Top Section)
**Layout:** 4-column grid displaying key metrics
- Each metric card: Compact design with large number, label, and percentage change
- Components per card: Icon (top-left), metric value (center, large), 24h change (bottom-right with colored indicator)
- Spacing: Tight padding (p-4), minimal gaps between cards (gap-4)

### 3. Creator Rankings Table
**Structure:**
- Sticky header row with sortable columns
- Columns: Rank, Creator (avatar + name/handle), Type badge, Followers, Weekly Growth, Engagement, Funding, Projects, Tokens
- Row height: h-16 with hover state
- Avatar: w-10 h-10 rounded-full
- Badges: Inline pill-style (px-2 py-1, text-xs, rounded-full)
- Numbers: Right-aligned with monospace font
- Growth indicators: Colored arrows (↑↓) with percentage

### 4. Ecosystem Tabs
**Design:**
- Horizontal tab bar with 5 categories (Zora, Base, Farcaster, Clanker, Pumpfun)
- Active tab: Underline indicator (border-b-2) with subtle background
- Tab content: Grid of creator cards (grid-cols-1 sm:grid-cols-2 lg:grid-cols-3)

### 5. Creator Profile Cards
**Structure (per ecosystem type):**
- Card dimensions: min-h-[200px] with consistent padding (p-6)
- Header: Avatar (w-12 h-12) + Name/Handle + Platform badge
- Metrics grid: 2-column layout for key stats
  - Zora: Mints, Volume, Floor Price, 24h Change
  - Base: Contracts Deployed, Gas Efficiency, TVL, Weekly Growth
  - Farcaster: Casts, Likes, Recasts, Engagement Rate
  - Clanker: Tokens Launched, Total Volume, ATH Price, Holders
  - Pumpfun: Meme Coins, Trading Volume, ATH, Current Holders
- Footer: CTA buttons (View Profile, Follow, Share)

### 6. Charts & Visualizations
**Implementation:**
- Use Recharts library (via npm)
- Chart container: aspect-[16/9] with responsive width
- Chart types: Line charts for TVL/volume trends, Bar charts for comparisons, Area charts for cumulative metrics
- Time period toggles: Inline buttons (24h, 7d, 30d, 90d, 1y, All)
- Tooltip: Minimal design with precise values

### 7. Sidebar Navigation (Desktop)
**Structure:**
- Fixed left sidebar on large screens (w-64), collapsible on tablet/mobile
- Navigation groups: Home, Metrics (TVL, Fees, Revenue), Tools (Swap, Bridge, Launch), Dashboards
- Icons: Heroicons via CDN (20px size)
- Item styling: flex items-center gap-3 px-4 py-2

### 8. Search & Filters
**Components:**
- Global search: Centered search bar with icon (w-full max-w-xl on desktop)
- Filter pills: Multi-select chips for Type (Creator/Builder/Influencer) and Category
- Active filters: Dismissible badges with X button (inline-flex items-center gap-2)

### 9. Stats Cards (Upcoming Unlocks, Inflows/Outflows)
**Design:**
- Compact cards in 2-3 column grid
- Card structure: Icon + Label + Large Number + Trend indicator
- Spacing: p-4, gap-2 between elements
- Border treatment: Subtle border-l-4 for visual hierarchy

## Responsive Behavior

**Breakpoints:**
- Mobile (< 640px): Single column, collapsible sidebar, horizontal scroll tables
- Tablet (640px - 1024px): 2-column grids, sticky table headers
- Desktop (> 1024px): Full 3-4 column layouts, fixed sidebar, multi-column tables

**Mobile Optimizations:**
- Table to card transformation: On mobile, convert table rows to stacked cards
- Horizontal scroll: Enable for tables that must remain tabular
- Bottom navigation: Fixed bottom bar for primary actions on mobile
- Compact metrics: Stack metric cards, reduce font sizes by 1-2 steps

## Animation Guidelines

**Minimal, Purposeful Motion:**
- Hover states: Subtle background fade (transition-colors duration-150)
- Tab switches: Content fade-in (fade-in-0 duration-200)
- Chart loads: Brief skeleton loading state, no elaborate animations
- Avoid: Parallax, scroll-triggered animations, elaborate transitions

## Accessibility

**Implementation:**
- High contrast ratios for all text (WCAG AAA for body text, AA for large text)
- Keyboard navigation: Focus rings on all interactive elements (focus:ring-2)
- Screen reader labels: Descriptive aria-labels for icons, charts, and data
- Responsive tables: Proper semantic HTML with <thead>, <tbody>, <th> scope attributes

## Images

**No hero images required** - This is a data-first interface. Images used sparingly:
- Creator avatars: User profile images (circular, w-10 to w-12)
- Platform logos: Small icons (w-6 h-6) in tabs and badges
- Chain icons: Inline with chain filters (w-5 h-5)
- Empty states: Simple illustrations for "no data" scenarios (max w-64, centered)

All images should be optimized, use Next.js Image component with proper sizing.

## Icon Strategy

**Library:** Heroicons (via CDN - https://heroicons.com)
**Usage:**
- Navigation: 20px outline icons
- Metrics: 24px solid icons for emphasis
- Tables: 16px icons for actions (sort, filter, external link)
- Buttons: 16-20px inline icons with consistent spacing (gap-2)

---

**Design Philosophy:** Dense, efficient, scannable. Every pixel serves a data-presentation purpose. Consistency across all metric displays. Fast, predictable interactions. Professional, trustworthy aesthetic matching DeFiLlama's proven analytics interface.