# State Management Patterns (Starter Template)

Add this section to your `.cursor/rules` file:

```html
<state_management>
**React Query Configuration**:
- QueryClient configured in `ProvidersWrapper.tsx`
- Default cache time: 5 minutes
- Stale time: 1 minute for real-time data
- Retry: 3 attempts for failed requests
- Background refetch: Enabled for active queries

**Server State Management**:
- Use React Query for all API calls and server state
- Cache keys: `['customers']`, `['quilts', customerId]`, `['invoices', status]`
- Optimistic updates for better UX
- Automatic background refetch after mutations
- Error handling with toast notifications

**Local State Patterns**:
- **Form State**: useState for simple forms, useReducer for complex forms
- **UI State**: useState for modals, drawers, loading states, filters
- **Data State**: useState for local data arrays, combined with React Query
- **Filter State**: useState with URL sync for data grids

**Context Providers** (from `app/src/providers/`):
- **AuthProvider**: User authentication and profile state
- **SettingsProvider**: User preferences and configuration
- **QuiltsRefreshProvider**: Cross-component quilt data synchronization
- **LayoutProvider**: Application layout and theme state
- **SnackbarProvider**: Toast notification management
- **TranslationProvider**: Internationalization state

**Custom Hooks Pattern**:
```typescript
// API hook example
export function useCustomers() {
  const [customers, setCustomers] = useState<ICustomer[]>([]);
  const [loading, setLoading] = useState(true);
  
  const fetchCustomers = useCallback(async () => {
    try {
      setLoading(true);
      const data = await customersApi.getCustomers();
      setCustomers(data);
    } catch (error) {
      toast.error('Failed to load customers');
    } finally {
      setLoading(false);
    }
  }, []);
  
  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);
  
  return { customers, loading, refetch: fetchCustomers };
}
```

**Data Grid State Management**:
- Server-side pagination, sorting, and filtering
- Local state for UI interactions (row selection, column visibility)
- Debounced search and filter updates
- Optimistic updates for better performance

**State Update Patterns**:
- **Optimistic Updates**: Update UI immediately, rollback on error
- **Background Sync**: Refresh data after mutations
- **Error Recovery**: Toast notifications with retry options
- **Loading States**: Consistent loading indicators

**Cross-Component Communication**:
- **QuiltsRefreshProvider**: Notify other components when quilts change
- **Event-driven updates**: Register/unregister refresh callbacks
- **Shared state**: Common data accessed through providers

**Form State Management**:
```typescript
// Complex form with useReducer
const [formState, dispatch] = useReducer(formReducer, initialState);

const formReducer = (state: FormState, action: FormAction) => {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value };
    case 'SET_ERRORS':
      return { ...state, errors: action.errors };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
};
```

**API Integration Patterns**:
- **Global Axios Instance**: Automatic CSRF and authentication
- **Error Handling**: Consistent error responses and user feedback
- **Type Safety**: Full TypeScript interfaces for API responses
- **Request/Response Interceptors**: Automatic token refresh and error handling

**Performance Optimizations**:
- **Memoization**: React.memo for expensive components
- **Callback Optimization**: useCallback for event handlers
- **Effect Dependencies**: Careful dependency arrays to prevent unnecessary re-renders
- **Debounced Updates**: Prevent excessive API calls during user input

**State Persistence**:
- **URL State**: Filters and pagination in URL parameters
- **Local Storage**: User preferences and settings
- **Session Storage**: Temporary UI state
- **Cookie-based**: Authentication and CSRF tokens

**Error State Management**:
- **Global Error Boundary**: Catch unhandled errors
- **Component-level Errors**: Local error states with fallback UI
- **API Error Handling**: Consistent error responses and user feedback
- **Retry Mechanisms**: Automatic retry for network failures
</state_management>
```
