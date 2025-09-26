# Component Library Reference (Starter Template)

Add this section to your `.cursor/rules` file:

```html
<component_library>
**UI Components** (from `app/src/components/ui/`):
- **Button**: Variants (default, destructive, outline, secondary, ghost, link, light), sizes (default, sm, lg, icon)
- **Card**: Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter
- **Input**: Form input with variants and validation states
- **Dialog**: Modal dialogs with DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogBody
- **Command**: Searchable command palette with CommandDialog, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem
- **Tabs**: Tabbed content with TabsList, Tab, TabPanel
- **Accordion**: Collapsible content with AccordionItem
- **Tooltip**: Hover information displays
- **Alert**: Toast notifications and alerts
- **Drawer**: Slide-out panels

**Data Grid Components** (from `app/src/components/data-grid/`):
- **DataGrid**: Main table component with server-side support, pagination, sorting, filtering
- **DataGridTable**: Table rendering with customizable cell spacing and borders
- **DataGridPagination**: Pagination controls with page size options
- **DataGridColumnFilter**: Column-specific filtering with dropdown options
- **DataGridColumnVisibility**: Show/hide column controls
- **DataGridEmpty**: Empty state display
- **DataGridLoader**: Loading state indicator

**Layout Components** (from `app/src/layouts/`):
- **Demo7Layout**: Main application layout with sidebar navigation
- **AuthLayout**: Authentication page layout
- **AuthBrandedLayout**: Branded authentication layout
- **ErrorLayout**: Error page layouts (404, 500)
- **Container**: Content wrapper with responsive padding

**Page Components** (from `app/src/pages/`):
- **QuiltsPage**: Main quilts management with advanced data grid, filtering, and CRUD operations
- **CustomersPage**: Customer management with contact information and relationship tracking
- **InvoicesPage**: Invoice creation, management, and PDF generation
- **CommunicationPage**: Messaging system with email templates and conversation management
- **DashboardPage**: Analytics dashboard with statistics and overview widgets
- **ActivityPage**: User activity tracking and audit logs
- **ImportExportPage**: Data import/export functionality with CSV/JSON support
- **ServicesPage**: Service configuration (machines, rates, materials, locations)
- **AccountPage**: User profile and settings management
- **DocumentationPage**: Getting started guides and help content

**Partial Components** (from `app/src/partials/`):
- **Toolbar**: Page headers with ToolbarHeading, ToolbarDescription, ToolbarActions, ToolbarPageTitle
- **Navbar**: Navigation components with dropdowns and user menus
- **Menu**: Sidebar navigation with collapsible sections
- **Modals**: Reusable modal components (Profile, Search, Welcome Message)
- **Common**: Avatar components and shared UI elements
- **Misc**: FAQ, Help, Starter components

**Specialized Components**:
- **ImageInput**: File upload with preview, validation, and drag-drop support
- **Scrollspy**: Navigation tracking for long content sections
- **Loaders**: Various loading indicators and spinners
- **KeenIcons**: Icon library with consistent styling

**Component Usage Patterns**:
- **Dark Theme**: All components support dark mode with `dark:` classes
- **Responsive**: Mobile-first design with responsive breakpoints
- **Accessibility**: ARIA labels, keyboard navigation, screen reader support
- **TypeScript**: Full type safety with proper interfaces
- **Error Boundaries**: Graceful error handling and fallback UI
- **Loading States**: Consistent loading indicators across components
- **Toast Notifications**: User feedback for actions and errors

**Data Grid Configuration**:
```typescript
// Server-side data grid example
<DataGrid
  columns={columns}
  serverSide={true}
  onFetchData={async (params) => {
    const response = await api.getData(params);
    return response.data;
  }}
  pagination={{
    size: 25,
    sizes: [10, 25, 50, 100]
  }}
  layout={{
    cellSpacing: 'md',
    cellBorder: true,
    card: true
  }}
  toolbar={<CustomToolbar />}
/>
```

**Modal Usage Pattern**:
```typescript
// Standard modal pattern
<Dialog open={isOpen} onOpenChange={setIsOpen}>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Modal Title</DialogTitle>
      <DialogDescription>Modal description</DialogDescription>
    </DialogHeader>
    <DialogBody>
      {/* Modal content */}
    </DialogBody>
  </DialogContent>
</Dialog>
```

**Form Component Pattern**:
```typescript
// Form with validation and dark theme
<form className="space-y-4">
  <div className="space-y-2">
    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
      Field Label
    </label>
    <Input 
      className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
      placeholder="Enter value..."
    />
  </div>
</form>
```
</component_library>
```
