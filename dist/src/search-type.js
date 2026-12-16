/**
 * An enum specifying the different types of search that can be conducted
 * through the SearchService.
 */
export var SearchType;
(function (SearchType) {
    SearchType[SearchType["DEFAULT"] = 0] = "DEFAULT";
    SearchType[SearchType["METADATA"] = 1] = "METADATA";
    SearchType[SearchType["FULLTEXT"] = 2] = "FULLTEXT";
    SearchType[SearchType["TV"] = 3] = "TV";
    SearchType[SearchType["RADIO"] = 4] = "RADIO";
    SearchType[SearchType["FEDERATED"] = 5] = "FEDERATED";
})(SearchType || (SearchType = {}));
//# sourceMappingURL=search-type.js.map