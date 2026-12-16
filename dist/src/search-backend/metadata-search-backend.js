import { SearchParamURLGenerator } from '../search-param-url-generator';
import { BaseSearchBackend } from './base-search-backend';
/**
 * The MetadataSearchBackend performs a `window.fetch` request to archive.org
 */
export class MetadataSearchBackend extends BaseSearchBackend {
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
        const url = `https://${this.baseUrl}${this.servicePath}/?service_backend=metadata&${queryAsString}`;
        return this.fetchUrl(url);
    }
}
//# sourceMappingURL=metadata-search-backend.js.map