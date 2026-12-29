/** Missing-content markers are for the author, so they never ship to visitors. */
export const showPlaceholders = process.env.NODE_ENV !== "production";
