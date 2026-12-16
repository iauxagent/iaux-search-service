import { SearchResponseDetails, } from './search-response-details';
import { SearchRequest } from './search-request';
/**
 * The top-level response model when retrieving a response from the page production service endpoint.
 *
 * @export
 * @class SearchResponse
 */
export class SearchResponse {
    constructor(json) {
        var _a, _b, _c;
        this.rawResponse = json;
        this.request = new SearchRequest(json.request);
        this.responseHeader = (_a = json.response) === null || _a === void 0 ? void 0 : _a.header;
        this.sessionContext = json.session_context;
        this.response = new SearchResponseDetails((_b = json.response) === null || _b === void 0 ? void 0 : _b.body, (_c = json.response) === null || _c === void 0 ? void 0 : _c.hit_schema);
    }
}
//# sourceMappingURL=search-response.js.map