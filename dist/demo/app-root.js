import { __decorate } from "tslib";
import { html, css, LitElement } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { choose } from 'lit/directives/choose.js';
import { SearchService } from '../src/search-service';
import './item-detail-query';
import './search-query';
let AppRoot = class AppRoot extends LitElement {
    constructor() {
        super(...arguments);
        this.searchServiceUrlOptions = this.initSearchServiceUrlOptions();
        this.queryType = 'search';
        this.searchService = new SearchService(this.searchServiceUrlOptions);
    }
    initSearchServiceUrlOptions() {
        var _a, _b;
        const params = new URL(window.location.href).searchParams;
        return {
            baseUrl: (_a = params.get('search_base_url')) !== null && _a !== void 0 ? _a : 'archive.org',
            servicePath: (_b = params.get('search_service_path')) !== null && _b !== void 0 ? _b : undefined,
            debuggingEnabled: !!params.get('debugging'),
        };
    }
    /** @inheritdoc */
    render() {
        return html `
      <fieldset>
        <legend>Query Type</legend>
        <input
          type="radio"
          id="search"
          name="query-type"
          value="search"
          ?checked=${this.queryType === 'search'}
          @change=${this.onQueryTypeChange}
        />
        <label for="search">Search</label>
        <input
          type="radio"
          id="item"
          name="query-type"
          value="item"
          ?checked=${this.queryType === 'item'}
          @change=${this.onQueryTypeChange}
        />
        <label for="item">Item</label>
      </fieldset>
      ${choose(this.queryType, [
            ['search', () => this.searchTemplate],
            ['item', () => this.itemTemplate],
        ])}
    `;
    }
    onQueryTypeChange(event) {
        const target = event.target;
        this.queryType = target.value;
    }
    get itemTemplate() {
        return html `
      <item-detail-query
        .searchService=${this.searchService}
      ></item-detail-query>
    `;
    }
    get searchTemplate() {
        var _a;
        return html ` <search-query
      .searchService=${this.searchService}
      ?debuggingEnabled=${(_a = this.searchServiceUrlOptions) === null || _a === void 0 ? void 0 : _a.debuggingEnabled}
    ></search-query>`;
    }
    static get styles() {
        return css `
      :host {
        font-size: 1.3rem;
      }

      .search-options {
        margin-top: 0.6rem;
      }

      .field-row {
        margin: 0.3rem 0;
      }

      fieldset {
        margin-bottom: 0.5rem;
      }

      #search-input {
        min-width: 220px;
      }

      #applied-filters {
        margin-top: 6px;
      }

      .filter {
        display: inline-block;
        margin-bottom: 3px;
        font-size: 1.1rem;
        font-family: sans-serif;
      }

      .filter-text {
        padding: 3px 3px 3px 6px;
        border-radius: 3px 0 0 3px;
        background: #ccc;
      }

      .remove-filter {
        all: unset;
        padding: 3px 6px;
        border-radius: 0 3px 3px 0;
        background: #ccc;
        cursor: pointer;
      }
      .remove-filter:hover {
        background: #999;
      }
      .remove-filter:active {
        background: #888;
      }

      .input-with-label {
        display: inline-flex;
        align-items: center;
        margin-right: 8px;
      }

      .params {
        white-space: pre-wrap;
      }
    `;
    }
};
__decorate([
    state()
], AppRoot.prototype, "searchServiceUrlOptions", void 0);
__decorate([
    state()
], AppRoot.prototype, "queryType", void 0);
__decorate([
    state()
], AppRoot.prototype, "searchService", void 0);
AppRoot = __decorate([
    customElement('app-root')
], AppRoot);
export { AppRoot };
//# sourceMappingURL=app-root.js.map