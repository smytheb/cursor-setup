# Cursor Custom Commands

This directory contains custom commands that can be executed in Cursor's agent chat.

## Available Commands

### Update Reference Files

**Command**: `Update Reference Files`

**Description**: Scans the codebase and updates Cursor reference files with new components, API routes, and other important changes.

**What it does**:
- Scans API routes and controllers in `api/` directory
- Scans React components in `app/src/` directory
- Checks for recent git changes
- Generates a summary report
- Provides recommendations for manual updates

**Usage**:
1. Open Cursor's agent chat
2. Type: `@Update Reference Files`
3. The command will scan your codebase and provide a detailed report

**Output**:
- Terminal output with colored sections showing scan results
- Summary JSON file saved to `.cursor/scan-summary.json`
- Recommendations for manual reference file updates

## How to Add New Commands

1. Create a new JSON file in this directory
2. Follow the structure of `update-references.json`
3. Point to a script in `.cursor/scripts/` directory
4. Make the script executable with `chmod +x`

### Command JSON Structure

```json
{
  "name": "Command Display Name",
  "description": "What the command does",
  "command": "node .cursor/scripts/your-script.js",
  "args": [],
  "cwd": "${WORKSPACE_ROOT}",
  "env": {},
  "output": "terminal"
}
```

## Script Development

Scripts should be placed in `.cursor/scripts/` and should:
- Be executable Node.js scripts
- Provide clear console output
- Handle errors gracefully
- Follow the project's coding standards

## Examples

### Basic Command Template

```json
{
  "name": "My Custom Command",
  "description": "Does something useful",
  "command": "node .cursor/scripts/my-command.js",
  "args": [],
  "cwd": "${WORKSPACE_ROOT}",
  "env": {},
  "output": "terminal"
}
```

### Command with Arguments

```json
{
  "name": "Command with Args",
  "description": "Takes arguments",
  "command": "node .cursor/scripts/command-with-args.js",
  "args": ["--verbose", "--output=report.json"],
  "cwd": "/Users/brandonsmythe/projects/cursor-setup",
  "env": {},
  "output": "terminal"
}
```

## Best Practices

1. **Clear Names**: Use descriptive command names
2. **Good Descriptions**: Explain what the command does
3. **Error Handling**: Scripts should handle errors gracefully
4. **Output**: Provide clear, colored console output
5. **Documentation**: Document what the command does and how to use it
6. **Testing**: Test commands before adding them to the repository

## Troubleshooting

### Command Not Found
- Ensure the JSON file is in `.cursor/commands/` directory
- Check that the script path is correct
- Verify the script is executable

### Script Errors
- Check the script syntax
- Ensure all dependencies are available
- Verify file paths are correct
- Check permissions on script files

### Output Issues
- Ensure the script writes to stdout/stderr
- Check that the `output` field is set to "terminal"
- Verify the working directory is correct
