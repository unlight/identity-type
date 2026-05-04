/**
 * Reference wrapper for types
 */
export type Ref<T> = T;

/**
 * Returns the type unchanged
 */
export type Identity<T> = T;

/**
 * Already common in TypeORM
 */
export type Relation<T> = T;

/**
 * Emphasizes that the type refers to itself
 */
export type Self<T> = T;

/**
 * Clear that the output equals the input
 */
export type Same<T> = T;

/**
 * Take the type as it is
 */
export type AsIs<T> = T;

/**
 * Explicitly says no transformation
 */
export type Unchanged<T> = T;

/**
 * Indicates a lazily evaluated type
 */
export type Lazy<T> = T;

/**
 * Used for forwarding generic parameters
 */
export type Forward<T> = T;

/**
 * Alternative name for a type
 */
export type Alias<T> = T;

/**
 * Placeholder for a type parameter
 */
export type Placeholder<T> = T;

/**
 * From combinatory logic (K is constant)
 */
export type K<T> = T;

/**
 * Short for identity, returns the type unchanged
 */
export type I<T> = T;
