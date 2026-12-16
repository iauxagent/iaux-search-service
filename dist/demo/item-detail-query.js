import { __decorate } from "tslib";
import { html, LitElement, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
let ItemDetailQuery = class ItemDetailQuery extends LitElement {
    constructor() {
        super(...arguments);
        this.isSearching = false;
    }
    get itemResults() {
        var _a;
        return (_a = this.response) === null || _a === void 0 ? void 0 : _a.response.extraInfo;
    }
    render() {
        return html `
      <fieldset>
        <legend>Item Query</legend>
        <form>
          <label for="item-input">Item ID: </label>
          <input type="text" id="item-input" placeholder="Enter Item ID" />
          <input type="submit" value="Go" @click=${this.search} />
        </form>
      </fieldset>

      ${this.isSearching ? html `<p>Searching...</p>` : nothing}
      ${this.itemResults
            ? html `
            <h3>Item Details:</h3>
            <pre>${JSON.stringify(this.itemResults, null, 2)}</pre>
          `
            : nothing}
      ${this.error
            ? html `
            <h3>Error:</h3>
            <pre>${this.error}</pre>
          `
            : nothing}
    `;
    }
    async search(event) {
        var _a, _b, _c;
        event.preventDefault();
        const itemId = (_b = (_a = this.shadowRoot) === null || _a === void 0 ? void 0 : _a.getElementById('item-input')) === null || _b === void 0 ? void 0 : _b.value;
        this.error = undefined;
        this.response = undefined;
        this.isSearching = true;
        const results = await ((_c = this.searchService) === null || _c === void 0 ? void 0 : _c.itemDetails(itemId));
        this.response = results === null || results === void 0 ? void 0 : results.success;
        this.error = results === null || results === void 0 ? void 0 : results.error;
        this.isSearching = false;
    }
};
__decorate([
    property({ type: Object })
], ItemDetailQuery.prototype, "searchService", void 0);
__decorate([
    state()
], ItemDetailQuery.prototype, "isSearching", void 0);
__decorate([
    state()
], ItemDetailQuery.prototype, "response", void 0);
__decorate([
    state()
], ItemDetailQuery.prototype, "error", void 0);
ItemDetailQuery = __decorate([
    customElement('item-detail-query')
], ItemDetailQuery);
export { ItemDetailQuery };
//# sourceMappingURL=item-detail-query.js.map