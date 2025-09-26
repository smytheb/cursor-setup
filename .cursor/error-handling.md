# Error Handling Patterns (Starter Template)

Add this section to your `.cursor/rules` file:

```html
<error_handling>
**Error Types and Categories**:
- **Network Errors**: API connection failures, timeouts, server unavailable
- **Validation Errors**: Form input validation, required fields, format errors
- **Authentication Errors**: Token expiry, unauthorized access, CSRF failures
- **File Upload Errors**: Size limits, type restrictions, upload failures
- **Business Logic Errors**: Duplicate entries, constraint violations, invalid operations
- **System Errors**: Database errors, server crashes, unexpected exceptions

**Error Response Format**:
```json
{
  "success": false,
  "error": "Human-readable error message",
  "code": "ERROR_CODE",
  "details": {
    "field": "specific field error",
    "validation": "validation details"
  }
}
```

**Toast Notification Patterns**:
- **Success**: `toast.success('Operation completed successfully!', { duration: 4000 })`
- **Error**: `toast.error('Operation failed: error message', { duration: 6000 })`
- **Info**: `toast.info('Important information', { duration: 5000 })`
- **Warning**: `toast.warning('Warning message', { duration: 5000 })`

**Error Handling Hierarchy**:
1. **Component Level**: Local error states with fallback UI
2. **Page Level**: Error boundaries for unhandled errors
3. **Global Level**: Global error boundary and interceptors
4. **Network Level**: Axios interceptors for API errors

**API Error Handling Pattern**:
```typescript
try {
  const response = await api.createItem(data);
  toast.success('Item created successfully!');
  return response.data;
} catch (error: any) {
  const errorMessage = error.response?.data?.error || 'Failed to create item';
  toast.error(errorMessage, { duration: 6000 });
  console.error('API error:', error);
  throw error;
}
```

**Form Validation Error Pattern**:
```typescript
// Client-side validation
if (!formData.name?.trim()) {
  toast.error('Name is required', { duration: 3000 });
  return;
}

if (formData.name.length > 50) {
  toast.error('Name must be 50 characters or less', { duration: 4000 });
  return;
}

// Server-side validation handling
catch (error: any) {
  if (error.response?.status === 400) {
    const validationErrors = error.response.data.details;
    // Handle specific field errors
    Object.keys(validationErrors).forEach(field => {
      toast.error(`${field}: ${validationErrors[field]}`, { duration: 4000 });
    });
  } else {
    toast.error('Validation failed', { duration: 6000 });
  }
}
```

**Authentication Error Handling**:
- **401 Unauthorized**: Clear auth state, redirect to login
- **403 Forbidden**: Show permission denied message
- **CSRF Token Errors**: Automatically refresh token and retry request
- **Token Expiry**: Handle gracefully with re-authentication flow

**File Upload Error Handling**:
```typescript
// File size validation
if (file.size > MAX_FILE_SIZE) {
  toast.error(`File size must be less than ${MAX_FILE_SIZE / 1024 / 1024}MB`, {
    duration: 6000
  });
  return;
}

// File type validation
const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
if (!allowedTypes.includes(file.type)) {
  toast.error('Invalid file type. Please upload JPEG, PNG, or PDF files.', {
    duration: 6000
  });
  return;
}
```

**Error Boundary Implementation**:
```typescript
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    // Log to error reporting service
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }
    return this.props.children;
  }
}
```

**Axios Interceptor Error Handling**:
```typescript
// Response interceptor for global error handling
axios.interceptors.response.use(
  (response) => response,
  async (error) => {
    // CSRF token errors
    if (error.response?.status === 403 && error.response?.data?.error?.includes('CSRF')) {
      try {
        await axios.get('/auth/csrf-token');
        return axios.request(error.config);
      } catch (csrfError) {
        // Handle CSRF refresh failure
      }
    }

    // Authentication errors
    if (error.response?.status === 401) {
      removeAuth();
      window.location.href = '/auth/login';
    }

    return Promise.reject(error);
  }
);
```

**Error Recovery Patterns**:
- **Retry Logic**: Automatic retry for network failures
- **Fallback UI**: Show alternative content when data fails to load
- **Graceful Degradation**: Continue with reduced functionality
- **User Guidance**: Provide clear next steps for error resolution

**Error Logging and Monitoring**:
- **Console Logging**: Development error tracking
- **User Feedback**: Toast notifications for user-facing errors
- **Error Reporting**: Production error monitoring service
- **Performance Tracking**: Monitor error rates and response times

**Common Error Scenarios**:
- **Network Timeout**: Show retry option with exponential backoff
- **Validation Failure**: Highlight specific form fields with errors
- **Permission Denied**: Show appropriate message and suggest contact admin
- **File Upload Failure**: Provide clear file requirements and retry option
- **Data Not Found**: Show empty state with helpful message
- **Server Error**: Show generic error with contact information

**Error Message Guidelines**:
- **User-Friendly**: Avoid technical jargon
- **Actionable**: Provide clear next steps
- **Specific**: Include relevant details (field names, limits)
- **Consistent**: Use same tone and format across application
- **Accessible**: Ensure screen readers can access error messages
</error_handling>
```
