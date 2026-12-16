/**
 * A model for the request parameters returned with each search response.
 */
export class SearchRequest {
    constructor(json) {
        this.clientParameters = json.client_parameters;
        this.backendRequests = json.backend_requests;
        this.kind = json.kind;
    }
}
//# sourceMappingURL=search-request.js.map