# Performance Guidelines (Starter Template)

Add this section to your `.cursor/rules` file:

```html
<performance_guidelines>
**Frontend Optimization Strategies**:
- **Code Splitting**: Route-based and component-based lazy loading
- **Bundle Optimization**: Tree shaking, minification, compression
- **Image Optimization**: WebP format, proper sizing, lazy loading
- **Caching**: Browser caching, service worker, CDN usage
- **Memoization**: React.memo, useMemo, useCallback for expensive operations

**React Performance Patterns**:
```typescript
// Memoization for expensive components
const ExpensiveComponent = React.memo(({ data, onUpdate }) => {
  const processedData = useMemo(() => {
    return data.map(item => expensiveCalculation(item));
  }, [data]);

  const handleUpdate = useCallback((id: string) => {
    onUpdate(id);
  }, [onUpdate]);

  return <div>{/* Component content */}</div>;
});

// Debounced search to prevent excessive API calls
const debouncedSearch = useMemo(
  () => debounce((term: string) => {
    setSearchResults(performSearch(term));
  }, 300),
  []
);
```

**Data Grid Performance**:
- **Server-side Pagination**: Load data in chunks (25-100 items per page)
- **Virtual Scrolling**: For large datasets (1000+ items)
- **Debounced Filtering**: Prevent excessive API calls during user input
- **Column Virtualization**: Hide/show columns based on viewport
- **Row Virtualization**: Render only visible rows

**API Performance Optimization**:
- **Database Indexing**: Index frequently queried fields
- **Query Optimization**: Use populate() efficiently, limit fields
- **Caching**: Redis for session data, query result caching
- **Pagination**: Limit results per request
- **Compression**: Gzip for API responses

**Bundle Size Optimization**:
- **Tree Shaking**: Remove unused code from bundles
- **Dynamic Imports**: Lazy load non-critical components
- **Library Analysis**: Monitor bundle size with webpack-bundle-analyzer
- **Code Splitting**: Split vendor and app code
- **Asset Optimization**: Compress images, use modern formats

**Image and Asset Optimization**:
- **WebP Format**: Use WebP for better compression
- **Responsive Images**: Different sizes for different viewports
- **Lazy Loading**: Load images when they enter viewport
- **CDN Usage**: Serve static assets from CDN
- **Compression**: Optimize images before upload

**Caching Strategies**:
- **Browser Caching**: Set appropriate cache headers
- **Service Worker**: Offline functionality and caching
- **API Caching**: Cache frequently accessed data
- **Component Caching**: Memoize expensive components
- **Query Caching**: React Query for server state

**Performance Monitoring**:
- **Bundle Analysis**: Regular bundle size monitoring
- **Core Web Vitals**: LCP, FID, CLS tracking
- **API Performance**: Response time monitoring
- **Error Tracking**: Performance-related errors
- **User Experience**: Real user monitoring (RUM)

**Database Performance**:
- **Indexing Strategy**: Index on frequently queried fields
- **Query Optimization**: Use explain() to analyze queries
- **Connection Pooling**: Efficient database connections
- **Aggregation**: Use MongoDB aggregation for complex queries
- **Pagination**: Implement efficient pagination

**Memory Management**:
- **Cleanup**: Proper cleanup in useEffect
- **Event Listeners**: Remove listeners on unmount
- **Large Datasets**: Process data in chunks
- **Memory Leaks**: Monitor for memory leaks in development
- **Garbage Collection**: Optimize object creation/destruction

**Network Optimization**:
- **Request Batching**: Combine multiple API calls
- **Request Deduplication**: Prevent duplicate requests
- **Compression**: Enable gzip/brotli compression
- **HTTP/2**: Use HTTP/2 for better multiplexing
- **CDN**: Serve static assets from CDN

**Performance Testing**:
- **Lighthouse**: Regular performance audits
- **Bundle Analysis**: Monitor bundle size changes
- **Load Testing**: Test API performance under load
- **Memory Profiling**: Monitor memory usage
- **Performance Budgets**: Set and enforce performance limits

**Common Performance Anti-patterns**:
- **Avoid**: Inline object/function creation in render
- **Avoid**: Unnecessary re-renders from prop changes
- **Avoid**: Large bundle sizes without code splitting
- **Avoid**: Blocking operations on main thread
- **Avoid**: Excessive API calls without debouncing

**Performance Best Practices**:
- **Measure First**: Use performance tools to identify bottlenecks
- **Optimize Critical Path**: Focus on above-the-fold content
- **Progressive Enhancement**: Ensure basic functionality works first
- **Monitor Continuously**: Set up performance monitoring
- **User-Centric**: Optimize for real user experience

**Tools and Metrics**:
- **Lighthouse**: Performance auditing
- **React DevTools Profiler**: Component performance
- **Webpack Bundle Analyzer**: Bundle size analysis
- **Chrome DevTools**: Performance profiling
- **Core Web Vitals**: User experience metrics
</performance_guidelines>
```
