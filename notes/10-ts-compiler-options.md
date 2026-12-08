## Configuring Typescript Compiler

1. Adding Watch Mode - `tsc filename.ts --watch` or `tsc filename.ts -w`
2. Compiling multiple files
   - To generate the tsconfig.json file in your project folder - `tsc --init`
   - Now execute `tsc --watch`

- The command creates a tsconfig.json file in your folder.
- This file tells the TypeScript compiler (tsc) how to compile your project like target version, module system, include or exclude paths.
- It marks the folder as a typeScript project root folder by providing compiler options.
- The compiler uses tsconfig.json to know which files to be compiled and how to handle them.

## Setting a Core Library

- which built‑in library declaration files that typeScript includes during compilation.
- "lib": ["esnext", "dom", "DOM.Iterable", "ScriptHost"] - This is equivalent to commented line of "lib":[] in tsconfig.json
- You're just overriding the defaults. If you omit "lib", TypeScript chooses a default set based on your "target".

## Options - allowJS | checkJS Options | JSX | declaration | declaration | declarationMap | sourceMap

These options are commented out by default; you may activate them as needed.

- "allowJS": true - It allows javascript files to be compiled purposely.
- "checkJS": true, - It checks the syntax of javascript files and if there are any potential errors that needs to be reported.
- "JSX": "preserve" - It tells typeScript to leave JSX as-is in the output .js files.
- "declaration": false - `filename.d.ts` - Helpful when you’re building a library or package that others will consume.
- "declarationMap": false - `filename.d.ts.map` - Useful for debugging type definitions.
- "sourceMap": false - `filename.js.map` - Essential for debugging compiled JavaScript in Browsers or Node.js.

## rootDir

It tells typescript compiler that which folder it should look for typescript files for compilation. By default it is set to root directory. This is usually set when you run `tsc --init`.

When you run tsc --watch, TypeScript compiles both the .ts files inside the src folder and those outside it. This happens because the compiler is still picking up files based on the default behavior or previously defined "include" settings. Even if you’ve commented out the "include" option, TypeScript will continue compiling all files it finds.

To prevent this, you should explicitly enable the "include" option and specify exactly which files or directories need to be compiled. That way, only the paths you define will be processed, and files outside those paths will be ignored

## outDir

It tells typescript compiler that - in which folder it should generate the output javascript files. By default it generates in the same folder where the typescript file is. Usually javascript files are generated inside `dist` folder. You can just uncomment the code in tsconfig.json like `"outDir": "./dist"`

Important Note - Whatever folder structure you maintain inside the src directory will be mirrored in the dist output.

## Prevents Emitting Javascript

1. "noEmit": true
   - If you've uncommented - then you will not be able to produce output javascript files.
   - This can be helpful when you would like to just check the type safety but do not want to generate output javascript files.
   - In real-time project, don't want to create a javascript file for every time - just need to generate it once development is finished.
2. "noEmitOnError": true
   - Generate the output javascript file only when there is no compilation error in typescript file.
   - Even if a single file has any errors, none of the typescipt files will be compiled. Even those that are error‑free.

## Type Checking Compiler Options

- "noImplicitAny": true - It will not allow as to define type any variable as "any" type.
- "strictNullChecks": true
- "alwaysStrict": true - Generate all the javascript files in strict-mode.

## Code Quality Compiler Options

- "noUnusedLocals": true - If you declared any local variables but not being used it in your code then it shows a warning.
- "noUnusedParameters": true
- "noImplicitReturns": true - Function can return a value based on certain condition or can do something else. Not all code paths return a value.