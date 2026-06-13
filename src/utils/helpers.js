/**
 * General helper functions.
 */

/**
 * Generate a new ID based on existing data.
 * @param {Array} items - Existing items with IDs
 * @param {string} prefix - ID prefix (e.g., 'SP', 'KH')
 * @returns {string} New ID
 */
export const generateId = (items, prefix) => {
  const maxNum = items.reduce((max, item) => {
    const num = parseInt(item.id.replace(prefix, ''), 10);
    return num > max ? num : max;
  }, 0);
  const nextNum = String(maxNum + 1).padStart(3, '0');
  return `${prefix}${nextNum}`;
};

/**
 * Debounce a function call.
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, delay = 300) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

/**
 * Filter an array of items by a search query across specified fields.
 * @param {Array} items - Items to filter
 * @param {string} query - Search query
 * @param {string[]} fields - Fields to search in
 * @returns {Array} Filtered items
 */
export const filterBySearch = (items, query, fields) => {
  if (!query || !query.trim()) return items;
  const lowerQuery = query.toLowerCase().trim();
  return items.filter(item =>
    fields.some(field => {
      const value = item[field];
      return value && value.toString().toLowerCase().includes(lowerQuery);
    })
  );
};

/**
 * Filter items by a specific field value.
 * @param {Array} items - Items to filter
 * @param {string} field - Field name
 * @param {string} value - Value to match
 * @returns {Array} Filtered items
 */
export const filterByField = (items, field, value) => {
  if (!value || value === 'all') return items;
  return items.filter(item => item[field] === value);
};
