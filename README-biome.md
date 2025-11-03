# Biome Linter Setup

Biome has been added to your adventure game project as a fast linter and formatter.

## Available Scripts

```bash
# Check for linting issues
npm run lint

# Auto-fix linting issues where possible
npm run lint:fix

# Format code
npm run format

# Auto-format code
npm run format:fix

# Run both linting and formatting checks
npm run check

# Auto-fix both linting and formatting issues
npm run check:fix
```

## Current Configuration

The Biome configuration in `biome.json` has been set up to be lenient for your existing codebase:

- **Disabled rules** that would be too strict for legacy JavaScript code
- **Enabled important rules** for code quality and consistency
- **Configured formatting** to match your existing style preferences

## Common Issues Found

The linter currently finds these types of issues:

1. **Template literals** - Suggests using `\`template ${literals}\`` instead of `"string " + concatenation`
2. **Unused parameters** - Function parameters that aren't used
3. **Code structure** - Minor structural improvements

## Auto-fixing Issues

Many issues can be automatically fixed:

```bash
# Fix all auto-fixable issues
npm run check:fix
```

## Gradual Adoption

The configuration is designed for gradual adoption:

1. **Start with** the current lenient settings
2. **Run** `npm run lint` to see current issues
3. **Fix issues gradually** or auto-fix with `npm run lint:fix`
4. **Gradually enable** stricter rules in `biome.json` as you clean up the code

## Integration

Consider integrating Biome into your development workflow:

- **Pre-commit hooks** - Run checks before commits
- **CI/CD** - Add `npm run check` to your build pipeline
- **Editor integration** - Install Biome extension for VS Code/other editors

## Configuration

Edit `biome.json` to adjust rules as needed. You can gradually enable stricter rules:

```json
{
  "linter": {
    "rules": {
      "correctness": {
        "noUnusedVariables": "warn"  // Enable gradually
      }
    }
  }
}
``` 