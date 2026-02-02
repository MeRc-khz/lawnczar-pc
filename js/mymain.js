/*
 * Utility Functions
 */

/**
 * Toggles the display of the canvas element.
 */
const toggleCanvas = () => {
  const canvas = document.querySelector("#canvas");
  if (canvas) {
    canvas.style.display = canvas.style.display === "block" ? "none" : "block";
  }
};

/**
 * Clears the inner HTML of an element.
 * @param {string} selector - The CSS selector of the element to clear.
 */
const clearElement = (selector) => {
  const el = document.querySelector(selector);
  if (el) el.innerHTML = "";
};

/**
 * Toggles visibility between two elements. Shows the first, hides the second.
 * @param {string} showSelector - Selector of element to show.
 * @param {string} hideSelector - Selector of element to hide.
 */
const toggleVisibility = (showSelector, hideSelector) => {
  const showEl = document.querySelector(showSelector);
  const hideEl = document.querySelector(hideSelector);
  if (showEl) showEl.style.display = "block";
  if (hideEl) hideEl.style.display = "none";
};

/**
 * Helper to perform Fetch requests.
 * @param {string} method - 'GET', 'POST', etc.
 * @param {string} url - The URL to fetch.
 * @param {Object} [data] - The data to send (for POST).
 * @returns {Promise<string>} The response text.
 */
const apiRequest = async (method, url, data = null) => {
  const options = {
    method: method,
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  };

  if (data) {
    if (typeof data === "string") {
      options.body = data;
    } else {
      options.body = new URLSearchParams(data).toString();
    }
  }

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.text();
  } catch (error) {
    console.error("Fetch Error:", error);
    throw error;
  }
};

// Export functions to global scope for now (legacy compatibility)
window.toggleCanvas = toggleCanvas;
window.clearElement = clearElement;
window.toggleVisibility = toggleVisibility;
window.apiRequest = apiRequest;
