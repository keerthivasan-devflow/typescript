## Index Signatures

In TypeScript, "index properties" usually refer to index signatures and indexed access types. Index signatures let you define objects with dynamic property names, while indexed access types allow you to extract the type of a property from another type. Together, they provide flexibility for handling dynamic data while maintaining type safety.

Indexed property offers a way to create objects that can hold a dynamic set of properties where the property names are not known beforehand.

- key → property → index

- Known properties (name, age) coexist with dynamic ones, but all must conform to the union type — it means that once you add an index signature, every property in the object — both explicitly declared and dynamically added — must be assignable to the type defined in the index signature. Therefore, index signatures force all properties (including known ones) to conform to the signature’s value type.

- Alternatives → Modern TypeScript often prefers Record<K, V>, mapped types, or template literal types for stronger type safety.

## Usecases

1. Settings or Basic Configurations
2. Handling Dynamic API Data
3. Collections where the properties are not known upfront → User Information (For Example)
