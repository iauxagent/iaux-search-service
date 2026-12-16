import { SearchParamURLGenerator } from '../search-param-url-generator';
import { BaseSearchBackend } from './base-search-backend';
/**
 * The DefaultSearchBackend requests search results from archive.org without specifying a
 * `service_backend`, causing the PPS to use the appropriate default for the current context.
 */
export class DefaultSearchBackend extends BaseSearchBackend {
    constructor(options) {
        var _a;
        super(options);
        this.servicePath =
            (_a = options === null || options === void 0 ? void 0 : options.servicePath) !== null && _a !== void 0 ? _a : '/services/search/beta/page_production';
    }
    /** @inheritdoc */
    async performSearch(params) {
        if (this.debuggingEnabled && params.debugging === undefined) {
            params.debugging = true;
        }
        const urlSearchParam = SearchParamURLGenerator.generateURLSearchParams(params);
        const queryAsString = urlSearchParam.toString();
        const url = `https://${this.baseUrl}${this.servicePath}/?${queryAsString}`;
        // When performing a document fetch with a list of identifiers, we must pass them
        // in a POST body, rather than GET params.
        const { pageType, identifiers } = params;
        const needsDocumentFetchOptions = pageType === 'client_document_fetch' && !!(identifiers === null || identifiers === void 0 ? void 0 : identifiers.length);
        const options = needsDocumentFetchOptions
            ? {
                requestOptions: {
                    method: 'POST',
                    body: JSON.stringify({ doc_ids: identifiers }),
                    credentials: 'include',
                },
            }
            : undefined;
        return this.fetchUrl(url, options);
    }
}
//# sourceMappingURL=default-search-backend.js.map