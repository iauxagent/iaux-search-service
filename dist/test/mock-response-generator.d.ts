import { SearchParams } from '../src/search-params';
export declare class MockResponseGenerator {
    generateMockMetadataSearchResponse(params: SearchParams): Record<string, any>;
    generateMockFulltextSearchResponse(params: SearchParams): Record<string, any>;
    generateMockItemDetailsResponse(): Record<string, any>;
}
