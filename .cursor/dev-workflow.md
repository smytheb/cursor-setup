# Development Workflow (Starter Template)

Add this section to your `.cursor/rules` file:

```html
<development_workflow>
**Project Structure**:
- **Monorepo**: Separate `app/` (frontend) and `api/` (backend) directories
- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: Node.js + Express + MongoDB + Mongoose
- **Authentication**: Cookie-based with CSRF protection

**Development Environment Setup**:
```bash
# Install dependencies
cd app && npm install
cd ../api && npm install

# Start development servers
cd app && npm run dev    # Frontend on http://localhost:${FRONTEND_PORT} (e.g., 5173)
cd api && npm run dev    # Backend on http://localhost:${API_PORT} (e.g., 5000)
```

**Available Scripts**:
**Frontend (app/)**:
- `npm run dev`: Start Vite development server with hot reload
- `npm run build`: TypeScript compilation + Vite production build
- `npm run lint`: ESLint with auto-fix
- `npm run preview`: Preview production build locally

**Backend (api/)**:
- `npm run dev`: Start with nodemon (auto-restart on changes)
- `npm start`: Start production server
- `npm test`: Run Mocha/Chai tests

**Git Workflow**:
- **Feature Branches**: `feature/description` (e.g., `feature/quilt-pricing`)
- **Bug Fixes**: `fix/description` (e.g., `fix/upload-validation`)
- **Hotfixes**: `hotfix/description` (e.g., `hotfix/auth-bug`)
- **Commit Format**: `type(scope): description`
  - `feat(quilts): add pricing calculator`
  - `fix(auth): resolve CSRF token issue`
  - `docs(api): update route documentation`

**Code Quality Standards**:
- **TypeScript**: Strict mode enabled, no `any` types
- **ESLint**: Auto-fix on save, React hooks rules
- **Prettier**: Consistent code formatting
- **Tailwind**: Utility-first CSS, dark mode support
- **Component Structure**: Functional components with hooks

**Testing Strategy**:
- **Unit Tests**: Component logic and utilities
- **Integration Tests**: API endpoints and data flow
- **E2E Tests**: Critical user journeys (planned)
- **Manual Testing**: UI/UX validation and cross-browser testing

**Database Management**:
- **Migrations**: Scripts in `api/migrations/` directory
- **Dry Run**: Always test migrations with `--dry-run` first
- **Backup**: Regular database backups before migrations
- **Development Data**: Use realistic test data

**Environment Configuration**:
**Frontend (.env)**:
- `VITE_API_BASE_URL=http://localhost:5000/api`

**Backend (.env)**:
- `NODE_ENV=development`
- `API_PORT=5000`
- `DATABASE_URL=mongodb://localhost:27017/app-db`
- `JWT_SECRET=change-me`
- `CORS_ORIGIN=http://localhost:5173`
- `API_PREFIX=/api`
- `FRONTEND_URL=http://localhost:5173` (optional)

**Development Tools**:
- **Vite**: Fast development server with HMR
- **Nodemon**: Auto-restart backend on changes
- **ESLint**: Code linting and formatting
- **TypeScript**: Type safety and IntelliSense
- **Tailwind CSS**: Utility-first styling
- **React DevTools**: Component debugging
- **MongoDB Compass**: Database management

**Code Review Checklist**:
- [ ] TypeScript types properly defined
- [ ] Dark theme support implemented
- [ ] Error handling with toast notifications
- [ ] CSRF protection for API calls
- [ ] File upload validation
- [ ] Responsive design considerations
- [ ] Accessibility (ARIA labels, keyboard navigation)
- [ ] Performance optimizations (memoization, lazy loading)
- [ ] Security considerations (input validation, XSS prevention)

**Deployment Process**:
1. **Development**: Local development with hot reload
2. **Staging**: Test environment with real data
3. **Production**: Optimized build with monitoring
4. **Database**: Run migrations in staging first
5. **Rollback**: Plan for quick rollback if issues occur

**Performance Monitoring**:
- **Bundle Size**: Monitor frontend bundle size
- **API Response Times**: Track endpoint performance
- **Database Queries**: Optimize slow queries
- **Error Rates**: Monitor and alert on errors
- **User Experience**: Track key metrics

**Security Practices**:
- **Input Validation**: Both frontend and backend
- **Authentication**: Secure token handling
- **CSRF Protection**: All state-changing requests
- **File Uploads**: Type and size validation
- **Environment Variables**: Never commit secrets
- **Dependencies**: Regular security updates

**Documentation Standards**:
- **Code Comments**: Explain complex logic
- **API Documentation**: Keep route references updated
- **Component Documentation**: Props and usage examples
- **README Updates**: Keep setup instructions current
- **Changelog**: Track significant changes

**Troubleshooting Common Issues**:
- **Port Conflicts**: Check if ports 5173/5000 are available
- **CORS Errors**: Verify frontend URL in backend CORS config
- **Database Connection**: Ensure MongoDB is running
- **Build Errors**: Clear node_modules and reinstall
- **Type Errors**: Run `npm run lint` to auto-fix
- **Hot Reload Issues**: Restart development servers
</development_workflow>
```
