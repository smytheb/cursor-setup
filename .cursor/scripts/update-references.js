#!/usr/bin/env node

/**
 * Update Reference Files Script
 * 
 * This script scans the codebase and updates the Cursor reference files
 * with detected components, API routes, and other important changes.
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Configuration (path-agnostic to this repo's structure)
const PROJECT_ROOT = process.cwd();
const CURSOR_DIR = path.join(PROJECT_ROOT, '.cursor');
const API_DIR = path.join(PROJECT_ROOT, 'api');
const APP_DIR = path.join(PROJECT_ROOT, 'app', 'src');

// Reference file paths
const REFERENCE_FILES = {
  api: path.join(CURSOR_DIR, 'api-reference.md'),
  components: path.join(CURSOR_DIR, 'components.md'),
  stateManagement: path.join(CURSOR_DIR, 'state-management.md'),
  errorHandling: path.join(CURSOR_DIR, 'error-handling.md'),
  devWorkflow: path.join(CURSOR_DIR, 'dev-workflow.md'),
  performance: path.join(CURSOR_DIR, 'performance.md')
};

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logSection(title) {
  log(`\n${'='.repeat(50)}`, 'cyan');
  log(title, 'bright');
  log('='.repeat(50), 'cyan');
}

/**
 * Scan API routes and controllers
 */
function scanApiRoutes() {
  logSection('Scanning API Routes');
  
  const routes = [];
  const controllers = [];
  
  try {
    // Scan routes directory
    const routesDir = path.join(API_DIR, 'routes');
    if (fs.existsSync(routesDir)) {
      const routeFiles = fs.readdirSync(routesDir).filter(f => f.endsWith('.js'));
      
      for (const file of routeFiles) {
        const filePath = path.join(routesDir, file);
        const content = fs.readFileSync(filePath, 'utf8');
        
        // Extract route definitions
        const routeMatches = content.match(/router\.(get|post|put|delete|patch)\(['"`]([^'"`]+)['"`]/g);
        if (routeMatches) {
          routeMatches.forEach(match => {
            const method = match.match(/router\.(get|post|put|delete|patch)/)[1].toUpperCase();
            const route = match.match(/['"`]([^'"`]+)['"`]/)[1];
            routes.push({ method, route, file: file.replace('.js', '') });
          });
        }
      }
    }
    
    // Scan controllers directory
    const controllersDir = path.join(API_DIR, 'controllers');
    if (fs.existsSync(controllersDir)) {
      const controllerFiles = fs.readdirSync(controllersDir).filter(f => f.endsWith('.js'));
      controllers.push(...controllerFiles.map(f => f.replace('.js', '')));
    }
    
    log(`Found ${routes.length} API routes`, 'green');
    log(`Found ${controllers.length} controllers`, 'green');
    
    return { routes, controllers };
  } catch (error) {
    log(`Error scanning API: ${error.message}`, 'red');
    return { routes: [], controllers: [] };
  }
}

/**
 * Scan React components
 */
function scanComponents() {
  logSection('Scanning React Components');
  
  const components = {
    ui: [],
    dataGrid: [],
    layouts: [],
    pages: [],
    partials: []
  };
  
  try {
    // Scan UI components
    const uiDir = path.join(APP_DIR, 'components', 'ui');
    if (fs.existsSync(uiDir)) {
      const uiFiles = fs.readdirSync(uiDir).filter(f => f.endsWith('.tsx') || f.endsWith('.ts'));
      components.ui = uiFiles.map(f => f.replace(/\.(tsx|ts)$/, ''));
    }
    
    // Scan data grid components
    const dataGridDir = path.join(APP_DIR, 'components', 'data-grid');
    if (fs.existsSync(dataGridDir)) {
      const dataGridFiles = fs.readdirSync(dataGridDir).filter(f => f.endsWith('.tsx') || f.endsWith('.ts'));
      components.dataGrid = dataGridFiles.map(f => f.replace(/\.(tsx|ts)$/, ''));
    }
    
    // Scan layout components
    const layoutsDir = path.join(APP_DIR, 'layouts');
    if (fs.existsSync(layoutsDir)) {
      const layoutDirs = fs.readdirSync(layoutsDir).filter(f => 
        fs.statSync(path.join(layoutsDir, f)).isDirectory()
      );
      components.layouts = layoutDirs;
    }
    
    // Scan page components
    const pagesDir = path.join(APP_DIR, 'pages');
    if (fs.existsSync(pagesDir)) {
      const pageFiles = fs.readdirSync(pagesDir, { recursive: true })
        .filter(f => f.endsWith('.tsx') || f.endsWith('.ts'))
        .map(f => f.replace(/\.(tsx|ts)$/, '').replace(/\//g, '/'));
      components.pages = pageFiles;
    }
    
    // Scan partial components
    const partialsDir = path.join(APP_DIR, 'partials');
    if (fs.existsSync(partialsDir)) {
      const partialDirs = fs.readdirSync(partialsDir).filter(f => 
        fs.statSync(path.join(partialsDir, f)).isDirectory()
      );
      components.partials = partialDirs;
    }
    
    const totalComponents = Object.values(components).flat().length;
    log(`Found ${totalComponents} components total:`, 'green');
    log(`  - UI: ${components.ui.length}`, 'blue');
    log(`  - Data Grid: ${components.dataGrid.length}`, 'blue');
    log(`  - Layouts: ${components.layouts.length}`, 'blue');
    log(`  - Pages: ${components.pages.length}`, 'blue');
    log(`  - Partials: ${components.partials.length}`, 'blue');
    
    return components;
  } catch (error) {
    log(`Error scanning components: ${error.message}`, 'red');
    return components;
  }
}

/**
 * Scan for new hooks and utilities
 */
function scanHooksAndUtils() {
  logSection('Scanning Hooks and Utilities');
  
  const hooks = [];
  const utils = [];
  
  try {
    // Scan hooks
    const hooksDir = path.join(APP_DIR, 'hooks');
    if (fs.existsSync(hooksDir)) {
      const hookFiles = fs.readdirSync(hooksDir).filter(f => f.endsWith('.ts') || f.endsWith('.tsx'));
      hooks.push(...hookFiles.map(f => f.replace(/\.(ts|tsx)$/, '')));
    }
    
    // Scan utils
    const utilsDir = path.join(APP_DIR, 'utils');
    if (fs.existsSync(utilsDir)) {
      const utilFiles = fs.readdirSync(utilsDir).filter(f => f.endsWith('.ts'));
      utils.push(...utilFiles.map(f => f.replace(/\.ts$/, '')));
    }
    
    log(`Found ${hooks.length} custom hooks`, 'green');
    log(`Found ${utils.length} utility files`, 'green');
    
    return { hooks, utils };
  } catch (error) {
    log(`Error scanning hooks/utils: ${error.message}`, 'red');
    return { hooks: [], utils: [] };
  }
}

/**
 * Check for recent changes using git
 */
function getRecentChanges() {
  logSection('Checking Recent Changes');
  
  try {
    // Get changes from last 7 days
    const changes = execSync('git log --since="7 days ago" --name-only --pretty=format:""', { 
      encoding: 'utf8',
      cwd: PROJECT_ROOT 
    });
    
    const changedFiles = changes.split('\n').filter(f => f.trim()).filter(f => 
      f.includes('api/') || f.includes('app/src/')
    );
    
    log(`Found ${changedFiles.length} recently changed files`, 'green');
    
    return changedFiles;
  } catch (error) {
    log(`Error checking git changes: ${error.message}`, 'yellow');
    return [];
  }
}

/**
 * Update API reference file
 */
function updateApiReference(apiData) {
  logSection('Updating API Reference');
  
  try {
    const filePath = REFERENCE_FILES.api;
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Check if we need to update routes section
    const hasNewRoutes = apiData.routes.length > 0;
    
    if (hasNewRoutes) {
      log('New API routes detected - manual review recommended', 'yellow');
      log('Routes found:', 'blue');
      apiData.routes.forEach(route => {
        log(`  ${route.method} ${route.route} (${route.file})`, 'blue');
      });
    }
    
    // Check if we need to update controllers section
    const hasNewControllers = apiData.controllers.length > 0;
    
    if (hasNewControllers) {
      log('New controllers detected - manual review recommended', 'yellow');
      log('Controllers found:', 'blue');
      apiData.controllers.forEach(controller => {
        log(`  ${controller}`, 'blue');
      });
    }
    
    if (!hasNewRoutes && !hasNewControllers) {
      log('No new API routes or controllers found', 'green');
    }
    
    return true;
  } catch (error) {
    log(`Error updating API reference: ${error.message}`, 'red');
    return false;
  }
}

/**
 * Update components reference file
 */
function updateComponentsReference(componentsData) {
  logSection('Updating Components Reference');
  
  try {
    const filePath = REFERENCE_FILES.components;
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Check for new components
    const totalComponents = Object.values(componentsData).flat().length;
    
    if (totalComponents > 0) {
      log('Components found - manual review recommended', 'yellow');
      log('Component breakdown:', 'blue');
      Object.entries(componentsData).forEach(([category, components]) => {
        if (components.length > 0) {
          log(`  ${category}: ${components.length} components`, 'blue');
        }
      });
    } else {
      log('No components found', 'green');
    }
    
    return true;
  } catch (error) {
    log(`Error updating components reference: ${error.message}`, 'red');
    return false;
  }
}

/**
 * Generate summary report
 */
function generateSummary(apiData, componentsData, hooksData, recentChanges) {
  logSection('Summary Report');
  
  const summary = {
    timestamp: new Date().toISOString(),
    api: {
      routes: apiData.routes.length,
      controllers: apiData.controllers.length
    },
    components: {
      total: Object.values(componentsData).flat().length,
      breakdown: Object.fromEntries(
        Object.entries(componentsData).map(([k, v]) => [k, v.length])
      )
    },
    hooks: hooksData.hooks.length,
    utils: hooksData.utils.length,
    recentChanges: recentChanges.length
  };
  
  log('Scan completed successfully!', 'green');
  log(`\nSummary:`, 'bright');
  log(`  API Routes: ${summary.api.routes}`, 'blue');
  log(`  Controllers: ${summary.api.controllers}`, 'blue');
  log(`  Components: ${summary.components.total}`, 'blue');
  log(`  Hooks: ${summary.hooks}`, 'blue');
  log(`  Utils: ${summary.utils}`, 'blue');
  log(`  Recent Changes: ${summary.recentChanges}`, 'blue');
  
  // Save summary to file
  const summaryPath = path.join(CURSOR_DIR, 'scan-summary.json');
  fs.writeFileSync(summaryPath, JSON.stringify(summary, null, 2));
  log(`\nSummary saved to: ${summaryPath}`, 'green');
  
  return summary;
}

/**
 * Main execution function
 */
function main() {
  log('🔍 Starter Reference Scanner', 'bright');
  log('Scanning codebase for updates...\n', 'cyan');
  
  try {
    // Scan different parts of the codebase
    const apiData = scanApiRoutes();
    const componentsData = scanComponents();
    const hooksData = scanHooksAndUtils();
    const recentChanges = getRecentChanges();
    
    // Update reference files
    const apiUpdated = updateApiReference(apiData);
    const componentsUpdated = updateComponentsReference(componentsData);
    
    // Generate summary
    const summary = generateSummary(apiData, componentsData, hooksData, recentChanges);
    
    // Final recommendations
    logSection('Recommendations');
    log('1. Review the scan results above', 'yellow');
    log('2. Manually update reference files if new components/routes were found', 'yellow');
    log('3. Check git changes for any missed updates', 'yellow');
    log('4. Test the updated reference files', 'yellow');
    
    log('\n✅ Reference scan completed successfully!', 'green');
    
  } catch (error) {
    log(`\n❌ Error during scan: ${error.message}`, 'red');
    process.exit(1);
  }
}

// Run the script
if (require.main === module) {
  main();
}

module.exports = {
  scanApiRoutes,
  scanComponents,
  scanHooksAndUtils,
  getRecentChanges,
  updateApiReference,
  updateComponentsReference,
  generateSummary
};
