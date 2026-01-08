# Pharma Dashboard - Development Plan & Work Structure

## 📋 Overview
This document outlines the step-by-step development plan for building a pharmaceutical data dashboard. The project uses React, Material-UI, Chart.js, and processes Excel data from `src/assets/data.xlsx`.

---

## 🎯 Development Philosophy
- **Work incrementally**: One component at a time
- **Priority-based**: Start with Sidebar, then build up
- **Quality UI**: Modern, responsive, and user-friendly
- **No Power BI needed**: Custom React dashboard solution

---

## 📦 Phase 1: Foundation & Setup
**Priority: Must complete before starting UI**

### Step 1: Install Dependencies
- Install `xlsx` library for Excel file parsing
- Verify existing dependencies (Material-UI, Chart.js, React Query) are working
- Install React Router (if needed for navigation)

### Step 2: Project Structure Setup
Create folder structure:
```
src/
├── components/
│   ├── layout/
│   │   ├── Sidebar.jsx
│   │   ├── AppBar.jsx
│   │   └── MainLayout.jsx
│   ├── dashboard/
│   │   ├── KPICard.jsx
│   │   ├── SummaryCards.jsx
│   │   └── DashboardPage.jsx
│   ├── charts/
│   │   ├── FormsChart.jsx
│   │   ├── PackageTypesChart.jsx
│   │   └── ChartWrapper.jsx
│   └── table/
│       ├── ProductsTable.jsx
│       ├── TableFilters.jsx
│       └── ExportButton.jsx
├── services/
│   └── dataService.js
├── pages/
│   ├── Dashboard.jsx
│   ├── ProductsTable.jsx
│   └── Analytics.jsx
├── hooks/
│   └── usePharmaData.js
├── utils/
│   └── constants.js
├── App.jsx
└── main.jsx
```

### Step 3: Theme Configuration
- Set up Material-UI theme with professional color scheme
- Configure Tailwind CSS integration
- Define typography, spacing, and color palette
- Create theme constants

---

## 🎨 Phase 2: Sidebar & Navigation
**Priority: ⭐ START HERE - First UI Component**

### Step 4: Sidebar Component
**File**: `src/components/layout/Sidebar.jsx`

**Features to implement:**
- Logo/Brand header at top
- Navigation menu items:
  - 🏠 Dashboard (icon: Dashboard)
  - 📊 Products Table (icon: TableChart)
  - 📈 Analytics (icon: Analytics)
  - ⚙️ Settings (icon: Settings)
- Active route highlighting
- Collapsible/expandable functionality
- Responsive behavior (hides on mobile, shows as drawer)

**Technical Details:**
- Use Material-UI `Drawer` component
- Use Material-UI `List` and `ListItem` for menu items
- Implement navigation state management
- Add hover effects and transitions

### Step 5: Sidebar Styling
- Material-UI Drawer with proper width (240px-280px)
- Hover effects on menu items
- Active state indicators (background color, icon color)
- Smooth transitions and animations
- Professional color scheme

### Step 6: Routing Setup
- Install and configure React Router
- Set up route structure:
  - `/` → Dashboard
  - `/products` → Products Table
  - `/analytics` → Analytics
  - `/settings` → Settings
- Connect sidebar navigation to routes
- Implement active route detection

---

## 🏗️ Phase 3: Main Layout Structure
**Priority: After Sidebar**

### Step 7: AppBar/Header Component
**File**: `src/components/layout/AppBar.jsx`

**Features:**
- Top navigation bar
- Title/Logo on left
- Global search bar (center/right)
- User menu/notifications (optional)
- Menu toggle button for mobile sidebar

### Step 8: Main Layout Wrapper
**File**: `src/components/layout/MainLayout.jsx`

**Features:**
- Combines Sidebar + AppBar + Content area
- Responsive grid system
- Proper spacing and padding
- Handles sidebar toggle state
- Content area with proper margins

---

## 💾 Phase 4: Data Layer
**Priority: Before Dashboard Content**

### Step 9: Excel Data Service
**File**: `src/services/dataService.js`

**Functions to create:**
- `loadExcelData()` - Loads and parses `data.xlsx`
- `parseExcelToJSON()` - Converts Excel to JSON format
- `transformData()` - Transforms data for charts/analysis
- `getUniqueValues()` - Helper for filters
- Error handling for file loading

**Data Structure Expected:**
- Product Key
- BRAND NAME
- STRENGTH
- UNIT OF STRENGTH
- PHARMACEUTICAL FORM
- Package Type
- PACK SIZE
- INN (International Nonproprietary Name)
- Saudi -Strenght Additional

### Step 10: React Query Setup
- Configure React Query provider in `App.jsx`
- Create custom hook `usePharmaData.js`
- Set up data fetching with caching
- Implement loading and error states
- Cache invalidation strategy

---

## 📊 Phase 5: Dashboard Page - Summary Cards
**Priority: After Data Layer**

### Step 11: KPI Summary Cards
**File**: `src/components/dashboard/SummaryCards.jsx`

**Cards to create:**
1. **Total Products Card**
   - Icon: Inventory
   - Number: Total count of products
   - Color: Primary

2. **Unique Pharmaceutical Forms Card**
   - Icon: Science
   - Number: Count of unique forms
   - Color: Secondary

3. **Package Types Count Card**
   - Icon: Package
   - Number: Count of unique package types
   - Color: Success

4. **Active Ingredients (INN) Count Card**
   - Icon: Medication
   - Number: Count of unique INNs
   - Color: Warning

**Design:**
- Material-UI Card component
- Large number display
- Icon on left/right
- Subtle shadow and hover effect

---

## 📈 Phase 6: Dashboard Page - Charts
**Priority: After Summary Cards**

### Step 12: Pharmaceutical Forms Chart
**File**: `src/components/charts/FormsChart.jsx`

**Chart Type**: Pie/Donut Chart
- Distribution of pharmaceutical forms
- Categories: Tablets, Injections, Solutions, etc.
- Interactive tooltips
- Color-coded segments
- Legend display

### Step 13: Package Types Chart
**File**: `src/components/charts/PackageTypesChart.jsx`

**Chart Type**: Bar Chart
- Distribution of package types
- Categories: Blister, Vial, Ampoule, etc.
- Horizontal or vertical bars
- Color-coded bars
- Value labels on bars

### Step 14: Additional Charts
**Files**: `src/components/charts/`

**Charts to add:**
- Strength Units Distribution (Bar Chart)
- Top Brands Chart (Horizontal Bar)
- INN Distribution (if needed)
- Any other relevant visualizations

**Chart Wrapper Component:**
- Reusable wrapper for all charts
- Consistent styling
- Loading states
- Error handling

---

## 📋 Phase 7: Products Table Page
**Priority: After Charts**

### Step 15: Data Table Component
**File**: `src/components/table/ProductsTable.jsx`

**Features:**
- Material-UI Table or DataGrid
- Display all columns from Excel:
  - Product Key
  - BRAND NAME
  - STRENGTH
  - UNIT OF STRENGTH
  - PHARMACEUTICAL FORM
  - Package Type
  - PACK SIZE
  - INN
  - Saudi -Strenght Additional
- Column headers matching Excel structure
- Responsive table design

### Step 16: Table Features
**Enhancements:**
- Search functionality (search across all columns)
- Column sorting (click header to sort)
- Pagination (10, 25, 50, 100 items per page)
- Row selection (optional - for bulk actions)
- Column visibility toggle
- Sticky header on scroll

---

## 🔍 Phase 8: Advanced Features
**Priority: After Basic Table**

### Step 17: Advanced Filtering
**File**: `src/components/table/TableFilters.jsx`

**Filter Options:**
- Filter by Pharmaceutical Form (dropdown/multi-select)
- Filter by Package Type (dropdown/multi-select)
- Filter by INN (Active Ingredient) (searchable dropdown)
- Filter by Brand Name (text input)
- Filter by Product Key (text input)
- Clear all filters button
- Active filters display (chips)

**Implementation:**
- Filter sidebar/panel
- Real-time filtering
- Filter state management
- URL query parameters (optional)

### Step 18: Export Functionality
**File**: `src/components/table/ExportButton.jsx`

**Features:**
- Export to CSV button
- Export to Excel button
- Export filtered data only
- Export all data
- Download with proper filename
- Progress indicator during export

---

## 📊 Phase 9: Analytics Page
**Priority: After Main Features**

### Step 19: Analytics Page
**File**: `src/pages/Analytics.jsx`

**Features:**
- Additional visualizations
- Comparison charts
- Trend analysis (if time-based data available)
- Custom date ranges (if applicable)
- Advanced statistics
- Data insights section

---

## 📱 Phase 10: Polish & Responsiveness
**Priority: Final Touches**

### Step 20: Responsive Design
**Breakpoints:**
- Mobile (< 600px)
  - Sidebar as drawer
  - Stack cards vertically
  - Horizontal scroll for table
  - Full-width charts
- Tablet (600px - 960px)
  - Collapsible sidebar
  - 2-column grid for cards
  - Responsive table
- Desktop (> 960px)
  - Full sidebar
  - 4-column grid for cards
  - Full table with all features

### Step 21: Loading States
**Components:**
- Loading spinners for data fetch
- Skeleton screens for cards
- Progress indicators for charts
- Loading overlay for table
- Smooth transitions

### Step 22: Error Handling
**Features:**
- Error boundaries for component errors
- Error messages for failed data loads
- Fallback UI for empty states
- User-friendly error messages
- Retry functionality

### Step 23: Final Polish
**Enhancements:**
- Smooth animations and transitions
- Hover effects on interactive elements
- Accessibility improvements (ARIA labels, keyboard navigation)
- Performance optimization (memoization, lazy loading)
- Code cleanup and documentation

---

## 🚀 Execution Order Summary

1. ✅ Install xlsx library
2. ✅ Create project folder structure
3. ✅ Set up Material-UI theme
4. ⭐ **Create Sidebar component (START HERE)**
5. ✅ Set up routing
6. ✅ Create AppBar/Header
7. ✅ Create main layout wrapper
8. ✅ Build data service for Excel
9. ✅ Set up React Query
10. ✅ Create Dashboard page with KPI cards
11. ✅ Add charts to dashboard
12. ✅ Create Products Table page
13. ✅ Add filtering functionality
14. ✅ Add export functionality
15. ✅ Create Analytics page
16. ✅ Make everything responsive
17. ✅ Add loading/error states
18. ✅ Final polish

---

## 📁 Complete File Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Sidebar.jsx          ← START HERE
│   │   ├── AppBar.jsx
│   │   └── MainLayout.jsx
│   ├── dashboard/
│   │   ├── KPICard.jsx
│   │   ├── SummaryCards.jsx
│   │   └── DashboardPage.jsx
│   ├── charts/
│   │   ├── FormsChart.jsx
│   │   ├── PackageTypesChart.jsx
│   │   └── ChartWrapper.jsx
│   └── table/
│       ├── ProductsTable.jsx
│       ├── TableFilters.jsx
│       └── ExportButton.jsx
├── services/
│   └── dataService.js
├── pages/
│   ├── Dashboard.jsx
│   ├── ProductsTable.jsx
│   └── Analytics.jsx
├── hooks/
│   └── usePharmaData.js
├── utils/
│   └── constants.js
├── App.jsx
└── main.jsx
```

---

## 🎨 Design Guidelines

### Color Scheme
- Primary: Professional blue (#1976d2)
- Secondary: Complementary color
- Success: Green for positive metrics
- Warning: Orange for alerts
- Error: Red for errors

### Typography
- Headings: Material-UI default or custom font
- Body: Readable sans-serif
- Consistent font sizes and weights

### Spacing
- Use Material-UI spacing system (8px grid)
- Consistent padding and margins
- Proper whitespace for readability

### Components
- Material-UI components for consistency
- Custom styling with Tailwind CSS where needed
- Responsive breakpoints
- Accessible components

---

## 📝 Notes

- Work on one component at a time
- Test each component before moving to next
- Keep code clean and well-commented
- Follow React best practices
- Use TypeScript if preferred (currently JSX)
- Regular commits after each phase

---

## ✅ Checklist

### Phase 1: Foundation
- [ ] Install xlsx library
- [ ] Create folder structure
- [ ] Set up theme

### Phase 2: Sidebar (START HERE)
- [ ] Create Sidebar component
- [ ] Add styling
- [ ] Set up routing

### Phase 3: Layout
- [ ] Create AppBar
- [ ] Create MainLayout

### Phase 4: Data
- [ ] Create data service
- [ ] Set up React Query

### Phase 5: Dashboard Cards
- [ ] Create KPI cards

### Phase 6: Charts
- [ ] Create Forms chart
- [ ] Create Package Types chart
- [ ] Add more charts

### Phase 7: Table
- [ ] Create Products Table
- [ ] Add table features

### Phase 8: Advanced
- [ ] Add filtering
- [ ] Add export

### Phase 9: Analytics
- [ ] Create Analytics page

### Phase 10: Polish
- [ ] Make responsive
- [ ] Add loading states
- [ ] Add error handling
- [ ] Final polish

---

**Last Updated**: [Current Date]
**Status**: Planning Phase - Ready to Start Development

