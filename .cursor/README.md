# Cursor Rules Organization

This directory contains generic development guidelines and reference documentation for a full‑stack starter.

## File Structure

```
.cursor/
├── rules/
│   └── rules.mdc                 # Main development rules (ALWAYS APPLIED)
├── api-reference.md              # Complete API documentation
├── components.md                 # UI component library reference
├── state-management.md           # State management patterns
├── error-handling.md             # Error handling strategies
├── dev-workflow.md               # Development process and workflow
├── performance.md                # Performance optimization guidelines
└── README.md                     # This file
```

## How It Works

### Main Rules File (`rules/rules.mdc`)
- **Priority**: Highest - always applied by Cursor
- **Content**: Core development rules, critical requirements, quick references
- **Format**: MDC (Markdown with YAML frontmatter)
- **Purpose**: Essential guidelines that must always be followed

### Reference Files (`.md` files)
- **Priority**: Referenced when needed for specific topics
- **Content**: Detailed documentation and comprehensive patterns
- **Format**: Standard Markdown
- **Purpose**: In-depth information for complex topics

## Usage

1. **Main Rules**: Always active - provides core development guidelines
2. **Reference Files**: Accessed when working on specific areas:
   - API development → `api-reference.md`
   - UI components → `components.md`
   - State management → `state-management.md`
   - Error handling → `error-handling.md`
   - Development process → `dev-workflow.md`
   - Performance optimization → `performance.md`

## Maintenance

- **Update MDC file**: When core rules change
- **Update MD files**: When adding new patterns, components, or processes
- **Keep synchronized**: Ensure references in MDC file match actual MD files
- **Version control**: Track changes to maintain consistency across team

## Benefits

- ✅ **Modular**: Easy to update specific sections
- ✅ **Focused**: Each file has a clear purpose
- ✅ **Maintainable**: Smaller files are easier to manage
- ✅ **Team-friendly**: Different team members can own different files
- ✅ **AI-friendly**: Provides comprehensive context for AI assistants
