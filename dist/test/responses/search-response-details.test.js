import { expect } from '@open-wc/testing';
import { Aggregation } from '../../src/models/aggregation';
import { ItemHit } from '../../src/models/hit-types/item-hit';
import { TextHit } from '../../src/models/hit-types/text-hit';
import { TvClipHit } from '../../src/models/hit-types/tv-clip-hit';
import { SearchResponseDetails, } from '../../src/responses/search-response-details';
import { FavoritedSearchHit } from '../../src/models/hit-types/favorited-search-hit';
import { Metadata } from '@internetarchive/iaux-item-metadata';
const itemSchema = {
    hit_type: 'item',
    field_properties: {},
};
const textSchema = {
    hit_type: 'text',
    field_properties: {},
};
const favSearchSchema = {
    hit_type: 'favorited_search',
    field_properties: {},
};
const responseBody = {
    hits: {
        total: 2,
        returned: 2,
        hits: [
            {
                fields: {
                    identifier: 'foo',
                    mediatype: 'texts',
                },
            },
            {
                fields: {
                    identifier: 'bar',
                    collection: ['baz'],
                },
            },
        ],
    },
    collection_titles: {
        baz: 'Baz Collection',
    },
    tv_channel_aliases: {
        foo: 'Foo Network',
    },
    collection_extra_info: {
        thumbnail_url: 'foo',
    },
};
const radioResponseBody = {
    hits: {
        total: 2,
        returned: 2,
        hits: [
            {
                hit_type: 'asr_text',
                fields: {
                    identifier: 'foo',
                    mediatype: 'audio',
                },
            },
            {
                hit_type: 'asr_text',
                fields: {
                    identifier: 'bar',
                    collection: ['baz'],
                },
            },
        ],
    },
};
const favSearchResponseBody = {
    hits: {
        total: 1,
        returned: 1,
        hits: [
            {
                hit_type: 'favorited_search',
                fields: {
                    query: 'foo',
                    mediatype: 'search',
                    title: 'Foo',
                },
            },
        ],
    },
};
const accountUploadsResponseBody = {
    page_elements: {
        uploads: {
            hits: {
                total: 2,
                returned: 2,
                hits: [
                    {
                        hit_type: 'item',
                        fields: {
                            identifier: 'foo',
                            mediatype: 'texts',
                        },
                    },
                    {
                        hit_type: 'item',
                        fields: {
                            identifier: 'bar',
                            collection: ['baz'],
                        },
                    },
                ],
            },
            aggregations: {
                subject: new Aggregation({
                    buckets: [{ key: 'foo', doc_count: 1 }],
                }),
            },
        },
    },
    account_extra_info: {
        account_details: {
            screenname: 'Foobar',
            user_item_identifier: '@foobar',
            user_since: '2010-01-02T03:04:05Z',
        },
        is_archivist: false,
        policy_settings: {
            is_archive_user: true,
            preferences: [],
            privileges: [],
        },
        user_item_metadata: {
            title: 'Foobar',
            description: 'Foo bar baz',
        },
    },
};
const accountReviewsResponseBody = {
    page_elements: {
        reviews: {
            hits: {
                total: 1,
                returned: 1,
                hits: [
                    {
                        hit_type: 'item',
                        fields: {
                            identifier: 'foo',
                            mediatype: 'texts',
                        },
                        review: {
                            reviewbody: 'foo bar baz',
                            reviewtitle: 'Foo Bar',
                            reviewer: 'Baz Quux',
                            reviewer_itemname: '@bazquux',
                            reviewdate: '2010-01-02 03:04:05',
                            createdate: '2011-02-03 04:05:06',
                            stars: '0',
                            __href__: 'https://example.com?reviewid=123',
                        },
                    },
                ],
            },
        },
    },
};
const accountLendingResponseBody = {
    page_elements: {
        lending: {
            loans: [
                {
                    fields: {
                        identifier: 'foo',
                        mediatype: 'texts',
                    },
                },
            ],
            waitlist: [
                {
                    hit_type: 'item',
                    fields: {
                        identifier: 'bar',
                        mediatype: 'texts',
                    },
                },
            ],
            loan_history: [
                {
                    hit_type: 'item',
                    fields: {
                        identifier: 'baz',
                        mediatype: 'texts',
                    },
                },
            ],
        },
    },
};
const accountWebArchivesResponseBody = {
    page_elements: {
        web_archives: [
            {
                url: 'https://example.com/',
                captures: ['20100102030405', '20110203040506'],
            },
            {
                url: 'https://web.archive.org/save/',
                captures: [], // This one will be skipped due to empty captures
            },
        ],
    },
};
// Also add a corresponding test to ensure metadata is used to populate response.results
const federatedSearchResponseBody = {
    page_elements: {
        service___fts: {
            hits: {
                total: 2,
                returned: 2,
                hits: [
                    {
                        hit_type: 'text',
                        fields: {
                            identifier: 'foo',
                            mediatype: 'texts',
                        },
                    },
                    {
                        hit_type: 'text',
                        fields: {
                            identifier: 'bar',
                            collection: ['baz'],
                        },
                    },
                ],
            },
        },
        service___tvs: {
            hits: {
                total: 1,
                returned: 1,
                hits: [
                    {
                        hit_type: 'tv_clip',
                        fields: {
                            identifier: 'foo',
                            mediatype: 'movies',
                            start: '52',
                            href: '/details/baz/start/52/end/112',
                        },
                    },
                ],
            },
        },
        service___rcs: {
            hits: {
                total: 1,
                returned: 1,
                hits: [
                    {
                        hit_type: 'asr_text',
                        fields: {
                            identifier: 'foo',
                            mediatype: 'texts',
                        },
                    },
                ],
            },
        },
        service___whisper: {
            hits: {
                total: 2,
                returned: 1,
                hits: [
                    {
                        hit_type: 'asr_text',
                        fields: {
                            identifier: 'foo',
                            mediatype: 'texts',
                        },
                    },
                ],
            },
        },
    },
};
const itemExtraInfoResponseBody = {
    extra_info: {
        thumbnail_url: 'foo',
        public_metadata: {
            title: 'Foo',
            creator: 'Bar',
            year: '2020',
        },
        item_size: 123,
        files_count: 10,
    },
};
describe('SearchResponseDetails', () => {
    it('constructs item hits', () => {
        var _a, _b, _c;
        const details = new SearchResponseDetails(responseBody, itemSchema);
        expect(details.results[0]).to.be.instanceOf(ItemHit);
        expect(details.results[0].identifier).to.equal('foo');
        expect((_a = details.results[0].mediatype) === null || _a === void 0 ? void 0 : _a.value).to.equal('texts');
        expect((_b = details.results[0].creator) === null || _b === void 0 ? void 0 : _b.value).to.be.undefined;
        expect(details.results[1].identifier).to.equal('bar');
        expect((_c = details.results[1].collection) === null || _c === void 0 ? void 0 : _c.value).to.equal('baz');
    });
    it('constructs text hits', () => {
        var _a, _b, _c;
        const details = new SearchResponseDetails(responseBody, textSchema);
        expect(details.results[0]).to.be.instanceOf(TextHit);
        expect(details.results[0].identifier).to.equal('foo');
        expect((_a = details.results[0].mediatype) === null || _a === void 0 ? void 0 : _a.value).to.equal('texts');
        expect((_b = details.results[0].creator) === null || _b === void 0 ? void 0 : _b.value).to.be.undefined;
        expect(details.results[1].identifier).to.equal('bar');
        expect((_c = details.results[1].collection) === null || _c === void 0 ? void 0 : _c.value).to.equal('baz');
    });
    it('constructs favorited search hits', () => {
        var _a, _b;
        const details = new SearchResponseDetails(favSearchResponseBody, favSearchSchema);
        expect(details.results[0]).to.be.instanceOf(FavoritedSearchHit);
        expect((_a = details.results[0].query) === null || _a === void 0 ? void 0 : _a.value).to.equal('foo');
        expect((_b = details.results[0].title) === null || _b === void 0 ? void 0 : _b.value).to.equal('Foo');
    });
    it('prefers hit-type specified on hit itself over schema hit-type', () => {
        var _a, _b, _c;
        const responseBodyWithTextHit = { ...responseBody };
        responseBodyWithTextHit.hits = {
            total: 2,
            returned: 2,
            hits: [
                {
                    hit_type: 'text',
                    fields: {
                        identifier: 'foo',
                        mediatype: 'texts',
                    },
                },
                {
                    fields: {
                        identifier: 'bar',
                        collection: ['baz'],
                    },
                },
            ],
        };
        const details = new SearchResponseDetails(responseBodyWithTextHit, itemSchema);
        expect(details.results[0]).to.be.instanceOf(TextHit); // From hit, not schema
        expect(details.results[0].identifier).to.equal('foo');
        expect((_a = details.results[0].mediatype) === null || _a === void 0 ? void 0 : _a.value).to.equal('texts');
        expect((_b = details.results[0].creator) === null || _b === void 0 ? void 0 : _b.value).to.be.undefined;
        expect(details.results[1]).to.be.instanceOf(ItemHit); // From schema
        expect(details.results[1].identifier).to.equal('bar');
        expect((_c = details.results[1].collection) === null || _c === void 0 ? void 0 : _c.value).to.equal('baz');
    });
    it('constructs item hits when hit type unspecified', () => {
        const details = new SearchResponseDetails(responseBody, {});
        expect(details.results[0]).to.be.instanceOf(ItemHit);
        expect(details.results[0].identifier).to.equal('foo');
    });
    it("constructs text hits for 'asr_text' hit type", () => {
        const details = new SearchResponseDetails(radioResponseBody, {});
        expect(details.results[0]).to.be.instanceOf(TextHit);
        expect(details.results[0].identifier).to.equal('foo');
    });
    it('includes aggregations', () => {
        const aggsResponseBody = {
            hits: {
                total: 0,
                returned: 0,
                hits: [],
            },
            aggregations: {
                foo: new Aggregation({
                    buckets: [
                        {
                            key: 'bar',
                            doc_count: 10,
                        },
                    ],
                }),
            },
        };
        const details = new SearchResponseDetails(aggsResponseBody, itemSchema);
        expect(details.results.length).to.equal(0);
        expect(details.aggregations).to.deep.equal({
            foo: new Aggregation({
                buckets: [
                    {
                        key: 'bar',
                        doc_count: 10,
                    },
                ],
            }),
        });
    });
    it('provides access to collection titles map', () => {
        const details = new SearchResponseDetails(responseBody, itemSchema);
        expect(details.results.length).to.equal(2);
        expect(details.collectionTitles).to.deep.equal({ baz: 'Baz Collection' });
    });
    it('collection titles map is optional', () => {
        const responseBodyWithoutTitles = { ...responseBody };
        delete responseBodyWithoutTitles.collection_titles;
        const details = new SearchResponseDetails(responseBodyWithoutTitles, itemSchema);
        expect(details.results.length).to.equal(2);
        expect(details.collectionTitles).to.be.undefined;
    });
    it('provides access to channel alias map', () => {
        const details = new SearchResponseDetails(responseBody, itemSchema);
        expect(details.results.length).to.equal(2);
        expect(details.tvChannelAliases).to.deep.equal({ foo: 'Foo Network' });
    });
    it('channel alias map is optional', () => {
        const responseBodyWithoutAliases = {
            ...responseBody,
        };
        delete responseBodyWithoutAliases.tv_channel_aliases;
        const details = new SearchResponseDetails(responseBodyWithoutAliases, itemSchema);
        expect(details.results.length).to.equal(2);
        expect(details.tvChannelAliases).to.be.undefined;
    });
    it('provides access to collection extra info', () => {
        const details = new SearchResponseDetails(responseBody, itemSchema);
        expect(details.results.length).to.equal(2);
        expect(details.collectionExtraInfo).to.deep.equal({ thumbnail_url: 'foo' });
    });
    it('collection extra info is optional', () => {
        const responseBodyWithoutExtraInfo = {
            ...responseBody,
        };
        delete responseBodyWithoutExtraInfo.collection_extra_info;
        const details = new SearchResponseDetails(responseBodyWithoutExtraInfo, itemSchema);
        expect(details.results.length).to.equal(2);
        expect(details.collectionExtraInfo).to.be.undefined;
    });
    it('provides access to account extra info', () => {
        var _a, _b, _c;
        const details = new SearchResponseDetails(accountUploadsResponseBody, itemSchema);
        expect((_b = (_a = details.accountExtraInfo) === null || _a === void 0 ? void 0 : _a.user_item_metadata) === null || _b === void 0 ? void 0 : _b.description).to.equal('Foo bar baz');
        expect((_c = details.accountExtraInfo) === null || _c === void 0 ? void 0 : _c.is_archivist).to.be.false;
    });
    it('account extra info is optional', () => {
        const accountBodyWithoutExtraInfo = {
            ...accountUploadsResponseBody,
        };
        delete accountBodyWithoutExtraInfo.account_extra_info;
        const details = new SearchResponseDetails(accountBodyWithoutExtraInfo, itemSchema);
        expect(details.results.length).to.equal(2);
        expect(details.accountExtraInfo).to.be.undefined;
    });
    it('provides access to hits from page element', () => {
        const details = new SearchResponseDetails(accountUploadsResponseBody, itemSchema);
        expect(details.results.length).to.equal(2);
        expect(details.results[0].identifier).to.equal('foo');
    });
    it('provides access to aggregations from page element', () => {
        var _a, _b;
        const details = new SearchResponseDetails(accountUploadsResponseBody, itemSchema);
        expect(details.aggregations).to.exist;
        expect((_b = (_a = details.aggregations) === null || _a === void 0 ? void 0 : _a.subject) === null || _b === void 0 ? void 0 : _b.buckets[0]).to.deep.equal({
            key: 'foo',
            doc_count: 1,
        });
    });
    it('provides access to hit reviews from reviews page element', () => {
        var _a, _b, _c, _d, _e, _f;
        const details = new SearchResponseDetails(accountReviewsResponseBody, itemSchema);
        expect(details.results.length).to.equal(1);
        expect(details.results[0].identifier).to.equal('foo');
        expect((_a = details.results[0].review) === null || _a === void 0 ? void 0 : _a.reviewbody).to.equal('foo bar baz');
        expect((_b = details.results[0].review) === null || _b === void 0 ? void 0 : _b.reviewtitle).to.equal('Foo Bar');
        expect((_c = details.results[0].review) === null || _c === void 0 ? void 0 : _c.reviewer).to.equal('Baz Quux');
        expect((_d = details.results[0].review) === null || _d === void 0 ? void 0 : _d.reviewer_itemname).to.equal('@bazquux');
        expect((_e = details.results[0].review) === null || _e === void 0 ? void 0 : _e.stars).to.equal(0);
        expect((_f = details.results[0].review) === null || _f === void 0 ? void 0 : _f.__href__).to.equal('https://example.com?reviewid=123');
    });
    it('provides access to lending page elements', () => {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
        const details = new SearchResponseDetails(accountLendingResponseBody, itemSchema);
        expect(details.results.length, 'results length').to.equal(1);
        expect(details.totalResults, 'total').to.equal(1);
        expect(details.returnedCount, 'returned').to.equal(1);
        expect((_d = (_c = (_b = (_a = details.pageElements) === null || _a === void 0 ? void 0 : _a.lending) === null || _b === void 0 ? void 0 : _b.loans) === null || _c === void 0 ? void 0 : _c[0]) === null || _d === void 0 ? void 0 : _d.identifier).to.equal('foo');
        expect((_h = (_g = (_f = (_e = details.pageElements) === null || _e === void 0 ? void 0 : _e.lending) === null || _f === void 0 ? void 0 : _f.waitlist) === null || _g === void 0 ? void 0 : _g[0]) === null || _h === void 0 ? void 0 : _h.identifier).to.equal('bar');
        expect((_m = (_l = (_k = (_j = details.pageElements) === null || _j === void 0 ? void 0 : _j.lending) === null || _k === void 0 ? void 0 : _k.loan_history) === null || _l === void 0 ? void 0 : _l[0]) === null || _m === void 0 ? void 0 : _m.identifier).to.equal('baz');
    });
    it('provides access to web archive page elements', () => {
        var _a, _b, _c, _d;
        const details = new SearchResponseDetails(accountWebArchivesResponseBody, itemSchema);
        expect(details.results.length, 'results length').to.equal(1);
        expect(details.totalResults, 'total').to.equal(1);
        expect(details.returnedCount, 'returned').to.equal(1);
        const webArchiveResult = details.results[0];
        expect((_a = webArchiveResult.title) === null || _a === void 0 ? void 0 : _a.value).to.equal('https://example.com/');
        expect((_c = (_b = webArchiveResult.capture_dates) === null || _b === void 0 ? void 0 : _b.values) === null || _c === void 0 ? void 0 : _c.length).to.equal(2);
        expect((_d = webArchiveResult.__href__) === null || _d === void 0 ? void 0 : _d.value).to.equal('https://web.archive.org/web/20100102030405/https://example.com/');
    });
    it('provides access to the hits from federated search', () => {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
        const details = new SearchResponseDetails(federatedSearchResponseBody, {});
        expect((_c = (_b = (_a = details.pageElements) === null || _a === void 0 ? void 0 : _a.service___fts) === null || _b === void 0 ? void 0 : _b.hits) === null || _c === void 0 ? void 0 : _c.hits).to.exist;
        expect((_f = (_e = (_d = details.pageElements) === null || _d === void 0 ? void 0 : _d.service___tvs) === null || _e === void 0 ? void 0 : _e.hits) === null || _f === void 0 ? void 0 : _f.hits).to.exist;
        expect((_j = (_h = (_g = details.pageElements) === null || _g === void 0 ? void 0 : _g.service___rcs) === null || _h === void 0 ? void 0 : _h.hits) === null || _j === void 0 ? void 0 : _j.hits).to.exist;
        expect((_m = (_l = (_k = details.pageElements) === null || _k === void 0 ? void 0 : _k.service___whisper) === null || _l === void 0 ? void 0 : _l.hits) === null || _m === void 0 ? void 0 : _m.hits).to.exist;
    });
    it('provides access to the hit counts from each federated search service', () => {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
        const details = new SearchResponseDetails(federatedSearchResponseBody, {});
        expect((_c = (_b = (_a = details.pageElements) === null || _a === void 0 ? void 0 : _a.service___fts) === null || _b === void 0 ? void 0 : _b.hits) === null || _c === void 0 ? void 0 : _c.total).to.equal(2);
        expect((_f = (_e = (_d = details.pageElements) === null || _d === void 0 ? void 0 : _d.service___tvs) === null || _e === void 0 ? void 0 : _e.hits) === null || _f === void 0 ? void 0 : _f.total).to.equal(1);
        expect((_j = (_h = (_g = details.pageElements) === null || _g === void 0 ? void 0 : _g.service___rcs) === null || _h === void 0 ? void 0 : _h.hits) === null || _j === void 0 ? void 0 : _j.total).to.equal(1);
        expect((_m = (_l = (_k = details.pageElements) === null || _k === void 0 ? void 0 : _k.service___whisper) === null || _l === void 0 ? void 0 : _l.hits) === null || _m === void 0 ? void 0 : _m.total).to.equal(2);
    });
    it('adds each service result count to total', () => {
        const details = new SearchResponseDetails(federatedSearchResponseBody, {});
        expect(details.totalResults).to.equal(6);
    });
    it('adds each service returned count to total', () => {
        const details = new SearchResponseDetails(federatedSearchResponseBody, {});
        expect(details.returnedCount).to.equal(5);
    });
    it('constructs text hits from federated full-text search', () => {
        var _a;
        const details = new SearchResponseDetails(federatedSearchResponseBody, {});
        expect((_a = details.federatedResults) === null || _a === void 0 ? void 0 : _a.fts[0]).to.be.instanceOf(TextHit);
    });
    it('constructs TV clip hits from federated TV search', () => {
        var _a;
        const details = new SearchResponseDetails(federatedSearchResponseBody, {});
        expect((_a = details.federatedResults) === null || _a === void 0 ? void 0 : _a.tvs[0]).to.be.instanceOf(TvClipHit);
    });
    it('constructs text hits from federated radio search', () => {
        var _a;
        const details = new SearchResponseDetails(federatedSearchResponseBody, {});
        expect((_a = details.federatedResults) === null || _a === void 0 ? void 0 : _a.rcs[0]).to.be.instanceOf(TextHit);
    });
    it('constructs text hits from federated media transcription search', () => {
        var _a;
        const details = new SearchResponseDetails(federatedSearchResponseBody, {});
        expect((_a = details.federatedResults) === null || _a === void 0 ? void 0 : _a.whisper[0]).to.be.instanceOf(TextHit);
    });
    it('constructs response with extra_info', () => {
        var _a, _b, _c, _d;
        const details = new SearchResponseDetails(itemExtraInfoResponseBody, {});
        expect((_a = details.extraInfo) === null || _a === void 0 ? void 0 : _a.thumbnail_url).to.equal('foo');
        expect((_b = details.extraInfo) === null || _b === void 0 ? void 0 : _b.item_size).to.equal(123);
        expect((_c = details.extraInfo) === null || _c === void 0 ? void 0 : _c.files_count).to.equal(10);
        expect((_d = details.extraInfo) === null || _d === void 0 ? void 0 : _d.public_metadata).to.be.instanceof(Metadata);
    });
});
//# sourceMappingURL=search-response-details.test.js.map