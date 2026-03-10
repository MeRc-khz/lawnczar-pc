export class LawnCzarComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    try {
      this.shadowRoot.innerHTML = `
        <link rel="stylesheet" href="/src/styles/tailwind.css">
        <style>
          :host { display: block; }
        </style>
        ${this.html()}
      `;
      this.afterRender();
    } catch (error) {
      console.error(`Error rendering component ${this.tagName}:`, error);
      this.shadowRoot.innerHTML = `<div class="p-4 bg-red-50 text-red-500 border border-red-200 rounded">Error loading ${this.tagName}</div>`;
    }
  }

  html() {
    return ``;
  }

  afterRender() {}

  // Helper to query shadow root
  $(selector) {
    return this.shadowRoot.querySelector(selector);
  }
}
