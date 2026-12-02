import { AuthenticationError, fetchDataAutoRetry, ResponseWithError } from './token';
import type { ImageProperty } from './componentRequests';

export interface SauceNaoResult {
    similarity: number;
    index: string;
    thumbnail: string;
    title: string;
    urls: string[];
    properties: ImageProperty[];
}

export const getSauceNaoConfig = async () =>
    fetchDataAutoRetry('/api/saucenao/config/', {}, 'GET') as Promise<{ configured: boolean }>;

export const saveSauceNaoConfig = async (apiKey: string) =>
    fetchDataAutoRetry('/api/saucenao/config/', { apiKey }, 'PUT') as Promise<{ configured: boolean }>;

export async function searchSauceNao(image: File | string): Promise<SauceNaoResult[]> {
    const form = new FormData();
    if (typeof image === 'string') form.append('src', image);
    else form.append('image', image);
    const response = await fetchDataAutoRetry('/api/saucenao/search/', form, 'POST', false) as { results: SauceNaoResult[] };
    return response.results;
}

export async function saveSauceNaoProperties(src: string, properties: ImageProperty[]): Promise<ImageProperty[]> {
    const response = await fetchDataAutoRetry('/api/saucenao/apply/', { src, properties }) as { properties: ImageProperty[] };
    return response.properties;
}

export function mergeImageProperties(existing: ImageProperty[], incoming: ImageProperty[]) {
    const merged = [...existing];
    for (const property of incoming) {
        if (!merged.some(({ name, value }) => name === property.name && value === property.value)) {
            merged.push(property);
        }
    }
    return merged;
}

export function sauceNaoErrorMessage(error: unknown, fallback: string) {
    if (error instanceof AuthenticationError) return '登录已过期，请重新登录。';
    if (error instanceof ResponseWithError && typeof error.data?.message === 'string' && !error.data.message.startsWith('<')) {
        return error.data.message;
    }
    return fallback;
}
