import { SearchServiceError, SearchServiceErrorType, } from '../search-service-error';
/**
 * Map from URL aliases for caching strategies to the corresponding PPS flags
 */
const CACHING_ALIASES = {
    reCache: JSON.stringify({ recompute: true }),
    noCache: JSON.stringify({ bypass: true }),
    dontCache: JSON.stringify({ no_compute: true }),
};
/**
 * Page types the page production service rejects a scope param on.
 */
const PAGE_TYPES_WITHOUT_SCOPE = ['item_details', 'account_details'];
/**
 * An abstract base class for search backends.
 */
export class BaseSearchBackend {
    constructor(options) {
        var _a, _b;
        this.baseUrl = (_a = options === null || options === void 0 ? void 0 : options.baseUrl) !== null && _a !== void 0 ? _a : 'archive.org';
        if ((options === null || options === void 0 ? void 0 : options.includeCredentials) !== undefined) {
            this.includeCredentials = options.includeCredentials;
        }
        else {
            // include credentials if the request is coming from an archive.org domain
            // since credentialed requests are only allowed from archive.org domains
            // due to CORS restrictions, see
            // https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSNotSupportingCredentials
            this.includeCredentials =
                window.location.href.match(/^https?:\/\/.*archive\.org(:[0-9]+)?/) !==
                    null;
        }
        const searchParams = new URL(window.location.href).searchParams;
        const scopeParam = searchParams.get('scope');
        const verboseParam = searchParams.get('verbose');
        const debuggingParam = searchParams.get('debugging');
        const cacheDebugParam = searchParams.get('cacheDebug');
        // Caching param aliases
        let cachingParam = '';
        for (const alias of Object.keys(CACHING_ALIASES)) {
            if (searchParams.get(alias)) {
                cachingParam = CACHING_ALIASES[alias];
                break;
            }
        }
        // Explicit PPS caching param overrides any aliases
        cachingParam = (_b = searchParams.get('caching')) !== null && _b !== void 0 ? _b : cachingParam;
        if ((options === null || options === void 0 ? void 0 : options.caching) !== undefined) {
            this.cachingFlags = options.caching;
        }
        else if (cachingParam) {
            this.cachingFlags = cachingParam;
        }
        if ((options === null || options === void 0 ? void 0 : options.debuggingEnabled) !== undefined) {
            this.debuggingEnabled = options.debuggingEnabled;
        }
        else if (debuggingParam || cacheDebugParam) {
            this.debuggingEnabled = true;
        }
        if ((options === null || options === void 0 ? void 0 : options.scope) !== undefined) {
            this.requestScope = options.scope;
        }
        else if (scopeParam) {
            this.requestScope = scopeParam;
        }
        if ((options === null || options === void 0 ? void 0 : options.verbose) !== undefined) {
            this.verbose = options.verbose;
        }
        else if (verboseParam) {
            this.verbose = !!verboseParam;
        }
    }
    /**
     * Fires a request to the URL (with this backend's options applied) and
     * asynchronously returns a Result object containing either the raw response
     * JSON or a SearchServiceError.
     */
    async fetchUrl(url, options) {
        var _a, _b, _c;
        const finalUrl = new URL(url);
        // The page production service rejects a scope param on item and account
        // details requests. Scope is a search concept that doesn't apply to loading
        // one item or account. A scope baked into the base URL or service path
        // swallows the start of the real query string, so page_type is also read
        // from the raw query.
        const rawQueryPageType = (_a = /[?&]page_type=([^&]*)/.exec(finalUrl.search)) === null || _a === void 0 ? void 0 : _a[1];
        const requestPageTypes = [
            finalUrl.searchParams.get('page_type'),
            rawQueryPageType,
        ];
        const rejectsScope = requestPageTypes.some(pageType => typeof pageType === 'string' &&
            PAGE_TYPES_WITHOUT_SCOPE.includes(pageType));
        if (rejectsScope) {
            finalUrl.searchParams.delete('scope');
        }
        else if (this.requestScope) {
            finalUrl.searchParams.set('scope', this.requestScope);
        }
        if (this.cachingFlags) {
            finalUrl.searchParams.set('caching', this.cachingFlags);
        }
        let response;
        // first try the fetch and return a networkError if it fails
        try {
            const fetchOptions = (_b = options === null || options === void 0 ? void 0 : options.requestOptions) !== null && _b !== void 0 ? _b : {
                credentials: this.includeCredentials ? 'include' : 'same-origin',
            };
            response = await fetch(finalUrl.href, fetchOptions);
        }
        catch (err) {
            const message = err instanceof Error
                ? err.message
                : typeof err === 'string'
                    ? err
                    : 'Unknown error';
            return this.getErrorResult(SearchServiceErrorType.networkError, message);
        }
        // then try json decoding and return a decodingError if it fails
        try {
            const json = await response.json();
            if (this.verbose) {
                this.printResponse(json);
            }
            if (json.debugging) {
                this.printDebuggingInfo(json);
            }
            // The PPS relays search engine errors with an `error` key in
            // the response section of the payload.
            const error = (_c = json.response) === null || _c === void 0 ? void 0 : _c.error;
            if (error) {
                return this.getErrorResult(SearchServiceErrorType.searchEngineError, error.message, error.forensics);
            }
            else {
                // success
                return { success: json };
            }
        }
        catch (err) {
            const message = err instanceof Error
                ? err.message
                : typeof err === 'string'
                    ? err
                    : 'Unknown error';
            return this.getErrorResult(SearchServiceErrorType.decodingError, message);
        }
    }
    getErrorResult(errorType, message, details) {
        const error = new SearchServiceError(errorType, message, details);
        const result = { error };
        return result;
    }
    /**
     * Logs a full response to the console, with truncated hits.
     */
    printResponse(json) {
        var _a, _b, _c, _d, _e;
        try {
            const clonedResponse = JSON.parse(JSON.stringify(json));
            // Keep at most the first hit, and throw away the rest
            const hits = (_c = (_b = (_a = clonedResponse === null || clonedResponse === void 0 ? void 0 : clonedResponse.response) === null || _a === void 0 ? void 0 : _a.body) === null || _b === void 0 ? void 0 : _b.hits) === null || _c === void 0 ? void 0 : _c.hits;
            if (Array.isArray(hits) && hits.length > 1) {
                const newHits = [];
                newHits.push(hits[0]);
                newHits.push(`*** ${hits.length - 1} hits omitted ***`);
                clonedResponse.response.body.hits.hits = newHits;
            }
            // Keep the aggregation keys but throw away their buckets
            const aggregations = (_e = (_d = clonedResponse === null || clonedResponse === void 0 ? void 0 : clonedResponse.response) === null || _d === void 0 ? void 0 : _d.body) === null || _e === void 0 ? void 0 : _e.aggregations;
            if (aggregations) {
                Object.entries(aggregations).forEach(([key, val]) => {
                    var _a, _b, _c, _d;
                    if (((_b = (_a = val) === null || _a === void 0 ? void 0 : _a.buckets) === null || _b === void 0 ? void 0 : _b.length) > 0) {
                        const clonedVal = JSON.parse(JSON.stringify(val));
                        clonedVal.buckets = `*** ${(_d = (_c = clonedVal.buckets) === null || _c === void 0 ? void 0 : _c.length) !== null && _d !== void 0 ? _d : 0} buckets omitted ***`;
                        clonedResponse.response.body.aggregations[key] = clonedVal;
                    }
                });
            }
            console.log(`***** RESPONSE RECEIVED *****`);
            console.groupCollapsed('Response');
            console.log(JSON.stringify(clonedResponse, null, 2));
            console.groupEnd();
        }
        catch (err) {
            console.error('Error printing search response:', err);
        }
    }
    /**
     * Logs PPS debugging info to the console if it is present on the response object
     */
    printDebuggingInfo(json) {
        var _a, _b;
        const debugInfo = json.debugging;
        const messages = (_a = debugInfo.messages) !== null && _a !== void 0 ? _a : [];
        const data = (_b = debugInfo.data) !== null && _b !== void 0 ? _b : {};
        console.log('***** BEGIN DEBUGGING *****');
        console.log('Full response:');
        console.log(JSON.stringify(json, null, 2));
        console.group('Debug messages');
        for (const message of messages) {
            console.log(message);
        }
        console.groupEnd();
        console.group('Debug data');
        for (const [key, val] of Object.entries(data)) {
            console.log(key, val);
        }
        console.groupEnd();
        console.log('***** END DEBUGGING *****');
    }
}
//# sourceMappingURL=base-search-backend.js.map