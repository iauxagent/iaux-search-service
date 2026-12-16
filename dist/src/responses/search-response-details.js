/* eslint-disable @typescript-eslint/no-explicit-any */
import { Aggregation } from '../models/aggregation';
import { ItemHit } from '../models/hit-types/item-hit';
import { TextHit } from '../models/hit-types/text-hit';
import { FavoritedSearchHit } from '../models/hit-types/favorited-search-hit';
import { WebArchiveHit } from '../models/hit-types/web-archive-hit';
import { TvClipHit } from '../models/hit-types/tv-clip-hit';
import { convertWebArchivesToSearchHits, LENDING_SUB_ELEMENTS, } from './page-elements';
import { ExtraInfo } from './extra-info';
/**
 * Implementation for search response details, converting raw response bodies
 * into a more consistent set of properties & types.
 */
export class SearchResponseDetails {
    constructor(body, schema) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q;
        /**
         * @inheritdoc
         */
        this.extraInfo = null;
        this.schema = schema;
        this.schemaHitType = schema === null || schema === void 0 ? void 0 : schema.hit_type;
        let firstPageElement;
        if (body === null || body === void 0 ? void 0 : body.page_elements) {
            this.pageElements = body.page_elements;
            firstPageElement = Object.values(this.pageElements)[0];
        }
        // Use hits directly from the body if available.
        // Otherwise, try extracting them from the first page_element
        let hits = (_a = body === null || body === void 0 ? void 0 : body.hits) === null || _a === void 0 ? void 0 : _a.hits;
        this.totalResults = (_c = (_b = body === null || body === void 0 ? void 0 : body.hits) === null || _b === void 0 ? void 0 : _b.total) !== null && _c !== void 0 ? _c : 0;
        this.returnedCount = (_e = (_d = body === null || body === void 0 ? void 0 : body.hits) === null || _d === void 0 ? void 0 : _d.returned) !== null && _e !== void 0 ? _e : 0;
        // If page elements include services i.e. fts,
        // this indicates a federated search,
        // so we should trigger the fed search results handler
        if (!(hits === null || hits === void 0 ? void 0 : hits.length) && ((_f = this.pageElements) === null || _f === void 0 ? void 0 : _f.service___fts)) {
            this.totalResults = 0;
            this.returnedCount = 0;
            this.handleFederatedPageElements();
        }
        else if (!(hits === null || hits === void 0 ? void 0 : hits.length) && ((_g = firstPageElement === null || firstPageElement === void 0 ? void 0 : firstPageElement.hits) === null || _g === void 0 ? void 0 : _g.hits)) {
            hits = firstPageElement.hits.hits;
            this.totalResults = (_h = firstPageElement.hits.total) !== null && _h !== void 0 ? _h : 0;
            this.returnedCount = (_j = firstPageElement.hits.returned) !== null && _j !== void 0 ? _j : 0;
        }
        else if ((_k = this.pageElements) === null || _k === void 0 ? void 0 : _k.lending) {
            hits = this.handleLendingPageElement();
        }
        else if ((_l = this.pageElements) === null || _l === void 0 ? void 0 : _l.web_archives) {
            hits = this.handleWebArchivesPageElement();
        }
        this.results = this.formatHits(hits);
        // Use aggregations directly from the body if available.
        // Otherwise, try extracting them from the first page_element.
        let aggregations = body === null || body === void 0 ? void 0 : body.aggregations;
        const bodyHasAggregations = this.aggregations && Object.keys(this.aggregations).length > 0;
        if (!bodyHasAggregations && (firstPageElement === null || firstPageElement === void 0 ? void 0 : firstPageElement.aggregations)) {
            aggregations = firstPageElement.aggregations;
        }
        // Construct Aggregation objects
        if (aggregations) {
            this.buildAggregations(aggregations);
        }
        if (body === null || body === void 0 ? void 0 : body.collection_titles) {
            this.collectionTitles = (_m = body.collection_titles) !== null && _m !== void 0 ? _m : {};
        }
        if (body === null || body === void 0 ? void 0 : body.tv_channel_aliases) {
            this.tvChannelAliases = (_o = body.tv_channel_aliases) !== null && _o !== void 0 ? _o : {};
        }
        if (body === null || body === void 0 ? void 0 : body.collection_extra_info) {
            this.collectionExtraInfo = (_p = body.collection_extra_info) !== null && _p !== void 0 ? _p : null;
        }
        if (body === null || body === void 0 ? void 0 : body.account_extra_info) {
            this.accountExtraInfo = (_q = body.account_extra_info) !== null && _q !== void 0 ? _q : null;
        }
        if (body === null || body === void 0 ? void 0 : body.extra_info) {
            this.extraInfo = new ExtraInfo(body.extra_info);
        }
    }
    /**
     * Constructs correctly typed search results objects from raw hits.
     *
     * @param hits An array of raw hits data from the PPS
     * @returns An array of correctly-typed hits given each hit type
     */
    formatHits(hits) {
        var _a;
        return ((_a = hits === null || hits === void 0 ? void 0 : hits.map((hit) => {
            var _a;
            return SearchResponseDetails.createResult((_a = hit.hit_type) !== null && _a !== void 0 ? _a : this.schemaHitType, hit);
        })) !== null && _a !== void 0 ? _a : []);
    }
    /**
     * Constructs Aggregation objects from raw aggregations data and applies them
     * to this instance's aggregations property.
     * @param aggregations The raw aggregations data from the PPS
     */
    buildAggregations(aggregations) {
        this.aggregations = Object.entries(aggregations).reduce((acc, [key, val]) => {
            acc[key] = new Aggregation(val);
            return acc;
        }, {});
    }
    /**
     * Special handling for when the 'lending' page element is present on the response.
     * @returns An array of raw hits representing current loans.
     */
    handleLendingPageElement() {
        var _a, _b;
        const pageElements = (_a = this.pageElements) === null || _a === void 0 ? void 0 : _a.lending;
        const hits = (_b = pageElements.loans) !== null && _b !== void 0 ? _b : [];
        this.totalResults = hits.length;
        this.returnedCount = this.totalResults;
        // For loans, we also need to build hit models for each sub-element
        for (const subElement of LENDING_SUB_ELEMENTS) {
            pageElements[subElement] = this.formatHits(pageElements[subElement]);
        }
        return hits;
    }
    /**
     * Special handling for when the 'web_archives' page element is present on the response.
     * @returns An array of raw hits representing the web archive results.
     */
    handleWebArchivesPageElement() {
        var _a;
        const hits = convertWebArchivesToSearchHits((_a = this.pageElements) === null || _a === void 0 ? void 0 : _a.web_archives);
        this.totalResults = hits.length;
        this.returnedCount = this.totalResults;
        return hits;
    }
    /**
     * Special handling for when the federated search elements are present in the response.
     * Formats all non-metadata hits to a new federatedResults object in the results.
     */
    handleFederatedPageElements() {
        var _a, _b, _c, _d;
        const FEDERATED_PAGE_ELEMENTS = [
            'service___fts',
            'service___tvs',
            'service___rcs',
            'service___whisper',
            'metadata___mediatype___texts',
            'metadata___mediatype___movies',
            'metadata___mediatype___audio',
            'metadata___mediatype___software',
            'metadata___mediatype___image',
            'metadata___mediatype___etree',
        ];
        for (const element of FEDERATED_PAGE_ELEMENTS) {
            const simpleElementName = this.removePageElementPrefix(element);
            // Add service name to federated results section.
            // Create section if not already created.
            if (this.federatedResults) {
                this.federatedResults[element] = [];
            }
            else {
                this.federatedResults = { [simpleElementName]: [] };
            }
            // Add hits to service
            const pageElementHits = (_b = (_a = this.pageElements) === null || _a === void 0 ? void 0 : _a[element]) === null || _b === void 0 ? void 0 : _b.hits;
            if (pageElementHits === null || pageElementHits === void 0 ? void 0 : pageElementHits.hits) {
                this.federatedResults[simpleElementName] = this.formatHits(pageElementHits === null || pageElementHits === void 0 ? void 0 : pageElementHits.hits);
            }
            // Update totals with counts from this service
            this.totalResults += (_c = pageElementHits === null || pageElementHits === void 0 ? void 0 : pageElementHits.total) !== null && _c !== void 0 ? _c : 0;
            this.returnedCount += (_d = pageElementHits === null || pageElementHits === void 0 ? void 0 : pageElementHits.returned) !== null && _d !== void 0 ? _d : 0;
        }
    }
    /**
     * Utility method to remove 'service___' or 'metadata___mediatype___' from the beginning of
     * federated page element names, so that output will be cleaner.
     *
     * @param name Original page element name
     * @returns Page element name with prefix removed
     */
    removePageElementPrefix(name) {
        return name.split('___').pop();
    }
    /**
     * Returns a correctly-typed search result depending on the schema's hit_type.
     */
    static createResult(type, result) {
        switch (type) {
            case 'item':
                return new ItemHit(result);
            case 'text':
            case 'asr_text':
                return new TextHit(result);
            case 'favorited_search':
                return new FavoritedSearchHit(result);
            case 'web_archive':
                return new WebArchiveHit(result);
            case 'tv_clip':
                return new TvClipHit(result);
            default:
                // The hit type doesn't tell us what to construct, so just construct an ItemHit
                return new ItemHit(result);
        }
    }
}
//# sourceMappingURL=search-response-details.js.map