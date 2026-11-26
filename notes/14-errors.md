## Uncaught SyntaxError: Unexpected token 'export'

1. Include "type=module" in the script tag like below example

```html
<script type="module" src="dist/app.js"></script>
```

2. Update tsconfig.json where `"module": "none"` - This prevents typescript from inserting `export {}` in your compiled app.js file.
