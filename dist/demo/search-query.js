import { __decorate } from "tslib";
import { css, html, LitElement, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { map } from 'lit/directives/map.js';
import { SearchParamURLGenerator } from '../src/search-param-url-generator';
import { FilterMapBuilder } from '../src/filter-map-builder';
import { SearchType } from '../src/search-type';
let SearchQuery = class SearchQuery extends LitElement {
    constructor() {
        super(...arguments);
        this.debuggingEnabled = false;
        this.filterMap = {};
        this.loadingSearchResults = false;
        this.loadingAggregations = false;
        this.defaultAggregationsChecked = true;
        this.fullSearchResultsShown = false;
    }
    get searchResults() {
        var _a;
        return (_a = this.searchResponse) === null || _a === void 0 ? void 0 : _a.response.results;
    }
    get searchAggregations() {
        var _a;
        return (_a = this.aggregationsResponse) === null || _a === void 0 ? void 0 : _a.response.aggregations;
    }
    render() {
        return html `
      <fieldset>
        <legend>Search options</legend>
        <form>
          <label for="search-input">Query: </label>
          <input
            type="text"
            id="search-input"
            placeholder="Search Term or identifier"
          />
          <input type="submit" value="Go" @click=${this.search} />

          <span class="input-with-label">
            <input type="checkbox" id="search-within-check" />
            <label for="search-input-check">Search within collection</label>
          </span>

          <span class="input-with-label">
            <input
              type="checkbox"
              id="debug-info-check"
              ?checked=${this.debuggingEnabled}
            />
            <label for="debug-info-check">Include debugging info</label>
          </span>

          <fieldset class="search-options">
            <legend>Search type:</legend>
            <span class="input-with-label">
              <input
                type="radio"
                id="mds"
                name="search-type"
                value="mds"
                checked
              />
              <label for="mds"> &nbsp;Metadata </label>
            </span>
            <span class="input-with-label">
              <input type="radio" id="fts" name="search-type" value="fts" />
              <label for="fts"> &nbsp;Full text </label>
            </span>
          </fieldset>

          <fieldset class="search-options">
            <legend>Search size:</legend>
            <div class="field-row">
              <label for="num-rows">Number of result rows:</label>
              <input type="number" id="num-rows" value="10" min="0" max="999" />
            </div>
            <div class="field-row">
              <label for="num-aggs">Number of aggregation buckets:</label>
              <input type="number" id="num-aggs" value="6" min="0" max="999" />
            </div>
          </fieldset>

          <fieldset class="search-options">
            <legend>Sort by title:</legend>
            <span class="input-with-label">
              <input
                type="radio"
                id="sort-none"
                name="sort"
                value="none"
                checked
              />
              <label for="sort-none"> &nbsp;None </label>
            </span>
            <span class="input-with-label">
              <input type="radio" id="sort-asc" name="sort" value="asc" />
              <label for="sort-asc"> &nbsp;Ascending </label>
            </span>
            <span class="input-with-label">
              <input type="radio" id="sort-desc" name="sort" value="desc" />
              <label for="sort-desc"> &nbsp;Descending </label>
            </span>
          </fieldset>

          <fieldset class="search-options">
            <legend>Filters:</legend>
            <select id="filter-field" @change=${this.filterFieldChanged}>
              <option value="mediatype">Mediatype</option>
              <option value="year" data-numeric="true">Year</option>
              <option value="subject">Subject</option>
              <option value="language">Language</option>
              <option value="creator">Creator</option>
              <option value="collection">Collection</option>
              <option value="lending___status">Lending status</option>
            </select>
            <select id="filter-constraint">
              <option value="inc">includes</option>
              <option value="exc">excludes</option>
              <option value="gt" data-numeric="true" hidden>&gt;</option>
              <option value="gte" data-numeric="true" hidden>&gt;=</option>
              <option value="lt" data-numeric="true" hidden>&lt;</option>
              <option value="lte" data-numeric="true" hidden>&lt;=</option>
            </select>
            <input type="text" id="filter-value" />
            <button type="button" @click=${this.addFilterClicked}>
              Add filter
            </button>
            <div id="applied-filters">${this.appliedFiltersTemplate}</div>
          </fieldset>

          <fieldset class="search-options">
            <legend>Include aggregations for:</legend>
            <span class="input-with-label">
              <input
                type="checkbox"
                id="aggs-default"
                checked
                @change=${this.toggleDefaultAggregations}
              />
              <label for="aggs-default">Default (all) </label>
            </span>
            ${this.aggregationCheckboxTemplate('mediatype', 'Mediatype')}
            ${this.aggregationCheckboxTemplate('year', 'Year')}
            ${this.aggregationCheckboxTemplate('subject', 'Subject')}
            ${this.aggregationCheckboxTemplate('language', 'Language')}
            ${this.aggregationCheckboxTemplate('creator', 'Creator')}
            ${this.aggregationCheckboxTemplate('collection', 'Collection')}
            ${this.aggregationCheckboxTemplate('lending___status', 'Lending')}
          </fieldset>
        </form>
      </fieldset>

      ${this.searchResults || this.loadingSearchResults
            ? this.resultsTemplate
            : nothing}
    `;
    }
    filterFieldChanged(e) {
        var _a, _b;
        const target = e.target;
        const fieldIsNumeric = !!target.selectedOptions[0].dataset.numeric;
        const constraints = ((_b = (_a = this.shadowRoot) === null || _a === void 0 ? void 0 : _a.querySelectorAll('#filter-constraint option')) !== null && _b !== void 0 ? _b : []);
        for (const constraint of constraints) {
            constraint.toggleAttribute('hidden', !fieldIsNumeric && !!constraint.dataset.numeric);
        }
    }
    addFilterClicked() {
        const filterField = this.filterFieldInput.selectedOptions[0].value;
        const filterValue = this.filterValueInput.value;
        const filterConstraint = this.filterConstraintInput.selectedOptions[0]
            .value;
        if (!filterField || !filterConstraint || !filterValue) {
            return;
        }
        this.filterMap = new FilterMapBuilder()
            .setFilterMap(this.filterMap)
            .addFilter(filterField, filterValue, filterConstraint)
            .build();
        this.filterValueInput.value = '';
    }
    removeFilterClicked(e) {
        const target = e.target;
        const { field, value, constraint } = target.dataset;
        if (field && value && constraint) {
            this.filterMap = new FilterMapBuilder()
                .setFilterMap(this.filterMap)
                .removeSingleFilter(field, value, constraint)
                .build();
        }
    }
    get appliedFiltersTemplate() {
        const filtersArray = [];
        for (const [field, filters] of Object.entries(this.filterMap)) {
            for (const [value, constraint] of Object.entries(filters)) {
                // The constraint may be either a single item or an array
                if (Array.isArray(constraint)) {
                    for (const subConstraint of constraint) {
                        filtersArray.push({ field, value, constraint: subConstraint });
                    }
                }
                else {
                    filtersArray.push({ field, value, constraint });
                }
            }
        }
        if (filtersArray.length === 0)
            return html `<span>(no filters applied)</span>`;
        const readableConstraints = {
            inc: 'includes',
            exc: 'excludes',
            gt: '>',
            gte: '>=',
            lt: '<',
            lte: '<=',
        };
        return map(filtersArray, ({ field, value, constraint }) => {
            return html `
        <span class="filter">
          <span class="filter-text"
            >'${field}' ${readableConstraints[constraint]} '${value}'</span
          >
          <button
            type="button"
            class="remove-filter"
            data-field=${field}
            data-value=${value}
            data-constraint=${constraint}
            @click=${this.removeFilterClicked}
          >
            x
          </button>
        </span>
      `;
        });
    }
    aggregationCheckboxTemplate(value, label) {
        const id = `aggs-${value}`;
        return html `
      <span class="input-with-label">
        <input
          type="checkbox"
          id=${id}
          name="aggs"
          value=${value}
          checked
          ?disabled=${this.defaultAggregationsChecked}
        />
        <label for=${id}>${label} </label>
      </span>
    `;
    }
    get resultsTemplate() {
        return html `
      <details>
        <summary>PPS URL params</summary>
        ${this.lastSearchParams
            ? html `<div>
              Last search params:
              <pre class="params">${this.lastSearchParams}</pre>
            </div>`
            : nothing}
        ${this.lastAggregationParams
            ? html `<div>
              Last aggregation params:
              <pre class="params">${this.lastAggregationParams}</pre>
            </div>`
            : nothing}
      </details>
      ${this.loadingSearchResults
            ? html `<h3>Loading search results...</h3>`
            : [this.minimalSearchResultsTemplate, this.fullSearchResultsTemplate]}
      ${this.loadingAggregations
            ? html `<h3>Loading aggregations...</h3>`
            : this.aggregationsTemplate}
    `;
    }
    get minimalSearchResultsTemplate() {
        var _a;
        return html `
      <h2>Search Results</h2>
      <table>
        <thead>
          <tr>
            <th>Identifier</th>
            <th>Title</th>
            ${this.snippetsHeaderTemplate}
          </tr>
        </thead>
        <tbody>
          ${(_a = this.searchResults) === null || _a === void 0 ? void 0 : _a.map(hit => {
            var _a, _b;
            return html `
              <tr>
                <td>${hit.identifier}</td>
                <td>${(_b = (_a = hit.title) === null || _a === void 0 ? void 0 : _a.value) !== null && _b !== void 0 ? _b : '(Untitled)'}</td>
                ${this.snippetTemplate(hit)}
              </tr>
            `;
        })}
        </tbody>
      </table>
    `;
    }
    get fullSearchResultsTemplate() {
        return html `
      <button @click=${this.toggleFullSearchResults}>
        ${this.fullSearchResultsShown ? 'Hide' : 'Show'} all search results
      </button>
      ${this.fullSearchResultsShown
            ? html `<pre>
            ${JSON.stringify(this.searchResults, null, 2)}
          </pre
          >`
            : nothing}
    `;
    }
    get aggregationsTemplate() {
        var _a;
        return html `
      <div>
        <h2>Aggregations</h2>
        ${Object.entries((_a = this.searchAggregations) !== null && _a !== void 0 ? _a : {}).map(([key, agg]) => {
            return html `
            <h3>${key}</h3>
            <p>
              ${agg.buckets
                .map((bucket) => {
                if (typeof bucket === 'number') {
                    return bucket;
                }
                else {
                    return `${bucket.key} (${bucket.doc_count})`;
                }
            })
                .join(', ')}
            </p>
          `;
        })}
      </div>
    `;
    }
    get snippetsHeaderTemplate() {
        var _a;
        return ((_a = this.searchResults) === null || _a === void 0 ? void 0 : _a.some(hit => hit.highlight))
            ? html `<th>Snippets</th>`
            : html `${nothing}`;
    }
    snippetTemplate(hit) {
        return hit.highlight
            ? html `<td>${hit.highlight.value}</td>`
            : html `${nothing}`;
    }
    toggleDefaultAggregations() {
        var _a;
        this.defaultAggregationsChecked = (_a = this.defaultAggregationsCheckbox) === null || _a === void 0 ? void 0 : _a.checked;
    }
    toggleFullSearchResults() {
        this.fullSearchResultsShown = !this.fullSearchResultsShown;
    }
    /**
     * Conduct a full search (both hits and aggregations)
     */
    async search(e) {
        var _a;
        e.preventDefault();
        const term = this.searchInput.value;
        const checkedSearchType = (_a = this.shadowRoot) === null || _a === void 0 ? void 0 : _a.querySelector(`input[name='search-type']:checked`);
        const searchType = (checkedSearchType === null || checkedSearchType === void 0 ? void 0 : checkedSearchType.value) === 'fts'
            ? SearchType.FULLTEXT
            : SearchType.METADATA;
        this.fetchSearchResults(term, searchType);
        this.fetchAggregations(term, searchType);
    }
    /**
     * Fetch the search hits
     */
    async fetchSearchResults(query, searchType) {
        var _a, _b, _c, _d, _e, _f, _g;
        const sortParam = ((_a = this.checkedSort) === null || _a === void 0 ? void 0 : _a.value) === 'none'
            ? undefined
            : [
                {
                    field: 'title',
                    direction: (_b = this.checkedSort) === null || _b === void 0 ? void 0 : _b.value,
                },
            ];
        const numRows = Number((_c = this.rowsInput) === null || _c === void 0 ? void 0 : _c.value);
        const includeDebugging = (_d = this.debugCheck) === null || _d === void 0 ? void 0 : _d.checked;
        const searchParams = {
            query,
            rows: numRows,
            sort: sortParam,
            filters: this.filterMap,
            aggregations: { omit: true },
            debugging: includeDebugging,
            uid: 'demo',
        };
        if ((_e = this.searchWithinCheck) === null || _e === void 0 ? void 0 : _e.checked) {
            searchParams.pageTarget = query;
            searchParams.pageType = 'collection_details';
        }
        this.lastSearchParams = decodeURIComponent(SearchParamURLGenerator.generateURLSearchParams(searchParams).toString());
        this.loadingSearchResults = true;
        const result = await ((_f = this.searchService) === null || _f === void 0 ? void 0 : _f.search(searchParams, searchType));
        this.loadingSearchResults = false;
        if (result === null || result === void 0 ? void 0 : result.success) {
            this.searchResponse = result === null || result === void 0 ? void 0 : result.success;
        }
        else {
            alert(`Oh noes: ${(_g = result === null || result === void 0 ? void 0 : result.error) === null || _g === void 0 ? void 0 : _g.message}`);
            console.error('Error searching', result === null || result === void 0 ? void 0 : result.error);
        }
    }
    /**
     * Fetch the search aggregations (facets)
     */
    async fetchAggregations(query, searchType) {
        var _a, _b, _c, _d, _e;
        const checkedAggs = (_a = this.shadowRoot) === null || _a === void 0 ? void 0 : _a.querySelectorAll(`input[name='aggs']:checked`);
        const aggregations = {
            simpleParams: checkedAggs
                ? [...checkedAggs].map(elmt => elmt.value)
                : undefined,
        };
        const numAggs = Number((_b = this.numAggsInput) === null || _b === void 0 ? void 0 : _b.value);
        const includeDebugging = (_c = this.debugCheck) === null || _c === void 0 ? void 0 : _c.checked;
        const searchParams = {
            query,
            rows: 0,
            filters: this.filterMap,
            aggregationsSize: numAggs,
            debugging: includeDebugging,
            uid: 'demo',
        };
        if (!this.defaultAggregationsChecked) {
            searchParams.aggregations = aggregations;
        }
        this.lastAggregationParams = decodeURIComponent(SearchParamURLGenerator.generateURLSearchParams(searchParams).toString());
        this.loadingAggregations = true;
        const result = await ((_d = this.searchService) === null || _d === void 0 ? void 0 : _d.search(searchParams, searchType));
        this.loadingAggregations = false;
        if (result === null || result === void 0 ? void 0 : result.success) {
            this.aggregationsResponse = result === null || result === void 0 ? void 0 : result.success;
        }
        else {
            alert(`Oh noes: ${(_e = result === null || result === void 0 ? void 0 : result.error) === null || _e === void 0 ? void 0 : _e.message}`);
            console.error('Error searching', result === null || result === void 0 ? void 0 : result.error);
        }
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
    property({ type: Object })
], SearchQuery.prototype, "searchService", void 0);
__decorate([
    property({ type: Boolean })
], SearchQuery.prototype, "debuggingEnabled", void 0);
__decorate([
    query('#search-input')
], SearchQuery.prototype, "searchInput", void 0);
__decorate([
    query('#search-within-check')
], SearchQuery.prototype, "searchWithinCheck", void 0);
__decorate([
    query('#debug-info-check')
], SearchQuery.prototype, "debugCheck", void 0);
__decorate([
    query('#num-rows')
], SearchQuery.prototype, "rowsInput", void 0);
__decorate([
    query('#num-aggs')
], SearchQuery.prototype, "numAggsInput", void 0);
__decorate([
    query(`input[name='sort']:checked`)
], SearchQuery.prototype, "checkedSort", void 0);
__decorate([
    query('#filter-field')
], SearchQuery.prototype, "filterFieldInput", void 0);
__decorate([
    query('#filter-constraint')
], SearchQuery.prototype, "filterConstraintInput", void 0);
__decorate([
    query('#filter-value')
], SearchQuery.prototype, "filterValueInput", void 0);
__decorate([
    query('#aggs-default')
], SearchQuery.prototype, "defaultAggregationsCheckbox", void 0);
__decorate([
    state()
], SearchQuery.prototype, "filterMap", void 0);
__decorate([
    state()
], SearchQuery.prototype, "loadingSearchResults", void 0);
__decorate([
    state()
], SearchQuery.prototype, "loadingAggregations", void 0);
__decorate([
    state()
], SearchQuery.prototype, "lastSearchParams", void 0);
__decorate([
    state()
], SearchQuery.prototype, "lastAggregationParams", void 0);
__decorate([
    state()
], SearchQuery.prototype, "defaultAggregationsChecked", void 0);
__decorate([
    state()
], SearchQuery.prototype, "fullSearchResultsShown", void 0);
__decorate([
    state()
], SearchQuery.prototype, "searchResponse", void 0);
__decorate([
    state()
], SearchQuery.prototype, "aggregationsResponse", void 0);
SearchQuery = __decorate([
    customElement('search-query')
], SearchQuery);
export { SearchQuery };
//# sourceMappingURL=search-query.js.map