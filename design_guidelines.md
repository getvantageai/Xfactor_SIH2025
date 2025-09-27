# Xfactor AI Platform Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern AI/ML platforms like Notion, Linear, and enterprise dashboards, emphasizing clarity and professional functionality over flashy visuals.

**Design Principles**: Clean, data-driven interface that builds trust through transparency and clear information hierarchy.

## Core Design Elements

### A. Color Palette
**Primary Colors (Dark Mode)**:
- Background: 220 15% 8% (deep navy-black)
- Surface: 220 20% 12% (elevated navy)
- Primary: 217 91% 60% (bright blue)
- Text Primary: 0 0% 95% (near white)
- Text Secondary: 220 10% 70% (muted gray)

**Light Mode**:
- Background: 0 0% 98% (off-white)
- Surface: 0 0% 100% (pure white)
- Primary: 217 91% 55% (professional blue)
- Text Primary: 220 15% 15% (dark navy)
- Text Secondary: 220 10% 45% (medium gray)

**Accent Colors**:
- Success: 142 71% 45% (green for high XS scores)
- Warning: 38 92% 50% (amber for medium scores)
- Error: 0 72% 51% (red for low matches)

### B. Typography
**Font System**: Inter via Google Fonts CDN
- Headings: Inter 600 (Semibold)
- Body: Inter 400 (Regular)
- UI Elements: Inter 500 (Medium)
- Code/Data: JetBrains Mono 400

**Scale**: 
- H1: text-3xl (30px)
- H2: text-2xl (24px)
- H3: text-xl (20px)
- Body: text-base (16px)
- Small: text-sm (14px)

### C. Layout System
**Spacing**: Consistent use of Tailwind units: 2, 4, 6, 8, 12, 16
- Micro spacing: p-2, m-2 (8px)
- Standard spacing: p-4, m-4 (16px)
- Section spacing: p-8, m-8 (32px)
- Large spacing: p-12, m-12 (48px)

**Grid**: 12-column responsive grid with sidebar navigation

### D. Component Library

**Navigation**:
- Left sidebar with collapsible sections
- Top bar with user profile and notifications
- Breadcrumb navigation for deep pages

**Forms**:
- Clean input fields with subtle borders
- Multi-step forms with progress indicators
- File upload areas with drag-and-drop styling
- Psychometric test cards with radio buttons

**Data Displays**:
- XS Score badges with color-coded backgrounds (0-40 red, 41-70 amber, 71-100 green)
- Match cards showing applicant/role pairs
- Explainability panels with contribution bars
- Skill tag clouds with relevance highlighting

**Dashboards**:
- Card-based layout for metrics
- Sortable tables with advanced filtering
- Score visualization charts
- Match quality indicators

**Overlays**:
- Modal dialogs for detailed match explanations
- Slide-over panels for quick actions
- Toast notifications for system feedback

### E. Specific UI Treatments

**XS Score Display**:
- Large circular progress indicators for main scores
- Horizontal bar charts for explanation breakdowns
- Color-coded score ranges with clear legends

**Match Explanations**:
- Accordion-style expandable sections
- Skill overlap visualizations with highlighted matches
- Embedding similarity word clouds
- Psychometric alignment meters

**Upload Areas**:
- Prominent drag-and-drop zones
- Progress indicators during processing
- Success states with preview capabilities

**Sample Data Integration**:
- Clearly labeled demo content
- Easy toggle between sample and real data
- Visual indicators for test vs. production data

## Key Design Considerations

**Trust & Transparency**: Clean, medical/financial-grade UI that emphasizes the AI's explainability and reliability.

**Data Density**: Efficient use of space to display complex matching information without overwhelming users.

**Progressive Disclosure**: Starting with high-level match scores, then drilling down into detailed explanations.

**Responsive Design**: Mobile-friendly dashboards for on-the-go applicant checking.

**Performance Indicators**: Clear loading states and progress feedback during AI processing.

This design creates a professional, trustworthy platform that makes complex AI matching decisions transparent and actionable for both applicants and internship providers.