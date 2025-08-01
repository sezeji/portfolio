# U.S. Web Design System (USWDS) Guidelines

This application now follows the U.S. Web Design System (USWDS) design principles and tokens. Please follow these guidelines when making changes.

## General Guidelines

* Use semantic HTML elements and ensure accessibility is prioritized
* Follow USWDS spacing system using 8px increments
* Use system fonts with fallbacks as defined in USWDS
* Maintain strong color contrast ratios (4.5:1 minimum for normal text)
* Implement clear focus indicators for keyboard navigation
* Use meaningful alt text for images and proper ARIA labels

## Color System

### Primary Colors
* **Primary Blue**: `#005ea2` - Use for primary actions and navigation
* **Primary Blue (hover)**: `#0050d8` - Use for hover states
* **Primary Blue (dark mode)**: `#58b4ff` - Use for dark theme primary

### Semantic Colors
* **Success**: `#00a91c` - Use for positive actions and confirmations
* **Warning**: `#ffbe2e` - Use for warnings and cautions
* **Error**: `#d54309` - Use for errors and destructive actions
* **Info**: `#00bde3` - Use for informational messages

### Gray Scale
* Follow USWDS gray scale from `--gray-5` (lightest) to `--gray-90` (darkest)
* Use `--gray-70` for primary text
* Use `--gray-50` for secondary text
* Use `--gray-20` for borders and dividers

## Typography

### Font System
* **Primary Font**: Public Sans with system font fallbacks (official U.S. government typeface)
* **Monospace Font**: Roboto Mono for code and data
* **Base Font Size**: 16px (1rem)

### Typography Scale
* **H1**: 2.25rem (36px) - Page titles
* **H2**: 1.875rem (30px) - Section headings
* **H3**: 1.5rem (24px) - Subsection headings
* **H4**: 1.25rem (20px) - Component headings
* **Body**: 1rem (16px) - Body text
* **Small**: 0.875rem (14px) - Supporting text
* **Caption**: 0.75rem (12px) - Captions and labels

### Typography Usage
* Use consistent heading hierarchy
* Maintain proper line spacing (1.5 for body text)
* Use appropriate font weights (normal: 400, medium: 500, bold: 700)

## Spacing System

### USWDS Spacing Scale
* **2px**: `--space-2px` - Fine adjustments
* **4px**: `--space-05` - Minimal spacing
* **8px**: `--space-1` - Base unit
* **12px**: `--space-105` - Small spacing
* **16px**: `--space-2` - Medium spacing
* **24px**: `--space-3` - Large spacing
* **32px**: `--space-4` - Extra large spacing
* **48px**: `--space-6` - Section spacing

### Spacing Usage
* Use consistent spacing throughout the interface
* Apply spacing-3 (24px) between major sections
* Use spacing-2 (16px) for component padding
* Use spacing-1 (8px) for small element spacing

## Components

### Buttons
* **Primary Button**: Use `.usa-button` class for main actions
* **Secondary Button**: Use `.usa-button--secondary` for alternative actions
* **Outline Button**: Use `.usa-button--outline` for tertiary actions
* **Disabled State**: Use `.usa-button--disabled` for inactive buttons

### Cards
* Use consistent border radius (4px)
* Apply proper shadow for elevation
* Maintain consistent padding (16px minimum)
* Use semantic colors for borders and backgrounds

### Forms
* Use proper label association with form controls
* Implement clear focus indicators
* Provide helpful error messages
* Use consistent input heights and padding

### Navigation
* Use clear navigation hierarchy
* Implement proper ARIA labels
* Ensure keyboard navigation works properly
* Use consistent active/hover states

## Accessibility

### Focus Management
* Ensure all interactive elements have visible focus indicators
* Use proper focus order for keyboard navigation
* Implement skip links for main content areas

### Color and Contrast
* Maintain minimum 4.5:1 contrast ratio for normal text
* Use 3:1 contrast ratio for large text and UI elements
* Don't rely solely on color to convey information

### ARIA and Semantics
* Use semantic HTML elements when possible
* Implement proper ARIA labels and descriptions
* Ensure form controls have associated labels
* Use proper heading hierarchy (h1-h6)

## Data Visualization

### Chart Colors
* Use USWDS color palette for consistency
* Ensure sufficient contrast in chart elements
* Use patterns or textures in addition to color for accessibility
* Maintain consistency across all charts

### Color Sequence
1. `--chart-1`: Primary Blue (`#005ea2`)
2. `--chart-2`: Success Green (`#00a91c`)
3. `--chart-3`: Warning Gold (`#ffbe2e`)
4. `--chart-4`: Error Red (`#d54309`)
5. `--chart-5`: Purple (`#7356b9`)

## Mobile and Responsive Design

### Breakpoints
* Mobile: 320px - 767px
* Tablet: 768px - 1023px
* Desktop: 1024px and above

### Mobile-First Approach
* Design for mobile first, then enhance for larger screens
* Use flexible grids and containers
* Implement touch-friendly interactive elements (minimum 44px)
* Optimize content hierarchy for smaller screens

## Performance and Optimization

### Loading States
* Implement skeleton screens for loading content
* Use appropriate loading indicators
* Provide feedback for long-running operations

### Images and Media
* Use appropriate image formats and sizes
* Implement lazy loading for images
* Provide alternative text for all images
* Use responsive image techniques

## Error Handling

### Error States
* Use consistent error messaging
* Provide clear instructions for resolution
* Use appropriate error colors and icons
* Implement proper error boundaries

### Form Validation
* Provide real-time validation feedback
* Use clear error messages
* Highlight invalid fields appropriately
* Offer suggestions for correction

## Testing and Quality Assurance

### Accessibility Testing
* Test with screen readers
* Verify keyboard navigation
* Check color contrast ratios
* Validate HTML semantics

### Cross-Browser Testing
* Test on major browsers (Chrome, Firefox, Safari, Edge)
* Verify responsive behavior
* Check for performance issues
* Validate accessibility features

## Implementation Notes

* Use CSS custom properties (variables) for consistency
* Implement proper component composition
* Follow React best practices for state management
* Use TypeScript for type safety
* Maintain consistent code formatting and structure