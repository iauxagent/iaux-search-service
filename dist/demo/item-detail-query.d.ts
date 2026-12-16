import { LitElement, TemplateResult } from 'lit';
import { SearchServiceInterface } from '../src/search-service-interface';
import { SearchResponse } from '../src/responses/search-response';
export declare class ItemDetailQuery extends LitElement {
    searchService?: SearchServiceInterface;
    isSearching: boolean;
    response?: SearchResponse;
    error?: Error;
    private get itemResults();
    render(): TemplateResult;
    search(event: Event): Promise<void>;
}
