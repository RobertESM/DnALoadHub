# DnA Load Hub - Design Guidelines

## Design Approach
**Selected System:** Carbon Design System (IBM)
**Rationale:** Purpose-built for data-intensive enterprise applications with excellent data table components, form patterns, and professional aesthetic. Ideal for governance and management tools.

## Typography System

**Font Stack:** IBM Plex Sans (primary), IBM Plex Mono (code/data)

**Hierarchy:**
- Page Titles: 32px, weight 300 (light)
- Section Headers: 24px, weight 400 (regular)
- Subsection Headers: 20px, weight 600 (semibold)
- Body Text: 14px, weight 400
- Table Headers: 14px, weight 600, uppercase, letter-spacing 0.32px
- Data/Metrics: 16px, IBM Plex Mono for numerical values
- Helper Text: 12px, weight 400

## Layout System

**Spacing Scale:** Tailwind units of **4, 6, 8, 12, 16** (as in p-4, gap-6, mb-8, py-12, mt-16)

**Grid Structure:**
- Main container: max-w-7xl, centered with px-6
- Two-column layouts for forms: 60/40 split (form left, context/help right)
- Data tables: full-width within container
- Sidebar navigation: fixed 240px width, main content flex-1

**Page Layout:**
- Top navigation bar: h-16, fixed, full-width
- Side navigation (if used): w-60, fixed left
- Main content area: ml-60 (if sidebar), py-8, px-6
- Page header section: pb-12 border-b
- Content sections: space-y-8

## Component Library

### Navigation
- **Top Bar:** Height 64px, horizontal layout with logo left, user profile/notifications right, breadcrumb below
- **Sidebar:** Collapsible, icon + label pattern, active state with left border accent
- **Breadcrumbs:** Small (12px), separated by "/" with last item bold

### Data Tables
- **Header Row:** Background treatment, 48px height, sticky on scroll
- **Data Rows:** 48px height, alternating subtle background, hover state
- **Row Actions:** Icon buttons (edit, delete) revealed on hover, aligned right
- **Pagination:** Bottom-aligned, showing "1-25 of 150" with page controls
- **Empty State:** Centered illustration + text + primary action button

### Forms & Inputs
- **Form Layout:** Vertical stacking, label above input, helper text below
- **Input Fields:** Height 40px, full-width, border radius 0 (sharp corners per Carbon)
- **Field Groups:** mb-6 between fields, mb-12 between sections
- **Labels:** 12px, weight 600, mb-2, required indicator (*)
- **Validation:** Inline error messages below field, red left border on error state
- **Multi-Step Forms:** Progress indicator at top, sections divided by subtle lines

### Cards & Containers
- **Project Cards:** Border (not shadow), p-6, hover state with subtle background shift
- **Metric Cards:** Fixed height, large number display (32px), label below (12px)
- **Status Cards:** Left border accent (4px width) indicating status type
- **Container Cards:** White background, border, p-8, mb-6

### Buttons & Actions
- **Primary Button:** Height 48px, px-8, weight 600, sharp corners (rounded-none)
- **Secondary Button:** Same size, outline variant
- **Icon Buttons:** 40px square, icon only, tooltip on hover
- **Button Groups:** gap-4 for horizontal layouts
- **Destructive Actions:** Always require confirmation modal

### Status & Indicators
- **Status Badges:** Small (24px height), px-3, uppercase 11px text, rounded-full
- **Progress Bars:** Height 8px, rounded corners, percentage label above
- **Loading States:** Skeleton screens for tables, spinner for actions
- **Notifications/Toasts:** Top-right corner, 4-second auto-dismiss, max-w-sm

### File Upload
- **Drag-Drop Zone:** Dashed border (2px), min-h-64, centered icon + text
- **File List:** Table format showing name, size, upload progress, remove action
- **Upload Progress:** Linear bar with percentage, cancellable

### Modals & Overlays
- **Modal:** max-w-2xl, centered, p-8, header with close button
- **Confirmation Dialogs:** max-w-md, title + message + action buttons (aligned right)
- **Side Panels:** Fixed right, w-96, slide-in animation, for details/editing

## Interaction Patterns

**Data Management Flow:**
1. List view (table) → Row click/action → Detail panel OR Modal
2. "Create New" button (top-right) → Multi-step form modal OR dedicated page
3. Bulk actions: Checkbox column left, action bar appears at top when items selected
4. Search/Filter: Persistent filter bar above table with collapsible advanced filters

**Audit Trail Display:**
- Timeline view with timestamp left, action description right
- Expandable rows for detailed change logs
- User avatar + name for each action

**Process Execution Tracking:**
- Stepper component showing current stage
- Real-time status updates
- Expandable sections for logs/errors

## Images

**No Hero Image** - This is a data-focused enterprise application. Skip decorative heroes.

**Functional Imagery:**
- Empty state illustrations: Simple line drawings (max 200px), centered in empty tables/lists
- User avatars: 32px circular in navigation, 40px in audit logs
- File type icons: 24px, displayed in file upload lists
- Status icons: 16px, inline with status text

## Visual Principles

- **Density:** Information-rich but scannable, use all available space purposefully
- **Hierarchy:** Clear visual weight differences between primary/secondary actions
- **Consistency:** Strict adherence to 8px grid, identical component sizing throughout
- **Trust:** Professional, no-nonsense aesthetic, minimal decorative elements
- **Accessibility:** Minimum 14px text, WCAG AA contrast, clear focus states