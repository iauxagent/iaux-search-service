import { __decorate } from "tslib";
import { SearchResponse } from './responses/search-response';
import { SearchType } from './search-type';
import { FulltextSearchBackend } from './search-backend/fulltext-search-backend';
import { MetadataSearchBackend } from './search-backend/metadata-search-backend';
import { TVSearchBackend } from './search-backend/tv-search-backend';
import { RadioSearchBackend } from './search-backend/radio-search-backend';
import { FederatedSearchBackend } from './search-backend/federated-search-backend';
import { DefaultSearchBackend } from './search-backend/default-search-backend';
import { Memoize } from 'typescript-memoize';
/**
 * The Search Service is responsible for taking the raw response provided by
 * the Search Backend and modeling it as a `SearchResponse` object.
 */
export class SearchService {
    constructor(backendOptions = {}) {
        this.backendOptions = backendOptions;
    }
    /** @inheritdoc */
    async search(params, searchType = SearchType.METADATA) {
        const searchBackend = SearchService.getBackendForSearchType(searchType, this.backendOptions);
        const rawResponse = await searchBackend.performSearch(params);
        if (rawResponse.error) {
            return rawResponse;
        }
        const modeledResponse = new SearchResponse(rawResponse.success);
        return { success: modeledResponse };
    }
    itemDetails(identifier) {
        const searchParams = {
            pageType: 'item_details',
            pageTarget: identifier,
        };
        return this.search(searchParams, SearchType.DEFAULT);
    }
    /**
     * Retrieve a search backend that can handle the given type of search.
     * @param type The type of search that the backend needs to handle.
     * @param options Options to pass to the search backend.
     */
    static getBackendForSearchType(type, options = {}) {
        switch (type) {
            case SearchType.METADATA:
                return new MetadataSearchBackend(options);
            case SearchType.FULLTEXT:
                return new FulltextSearchBackend(options);
            case SearchType.RADIO:
                return new RadioSearchBackend(options);
            case SearchType.TV:
                return new TVSearchBackend(options);
            case SearchType.FEDERATED:
                return new FederatedSearchBackend(options);
            default:
                return new DefaultSearchBackend(options);
        }
    }
}
SearchService.default = new SearchService();
__decorate([
    Memoize((type, options = {}) => {
        // We can memoize backends based on their params, to avoid constructing redundant backends
        const { includeCredentials = false, verbose = false, scope = '', baseUrl = '', } = options;
        return `${type};${includeCredentials};${verbose};${scope};${baseUrl}`;
    })
], SearchService, "getBackendForSearchType", null);
//# sourceMappingURL=search-service.js.map