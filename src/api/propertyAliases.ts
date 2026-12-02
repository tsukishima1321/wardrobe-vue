import { fetchDataAutoRetry, ResponseWithError } from './token';
import type { ImageProperty } from './componentRequests';

type AliasValues = { alias: string; canonicalValue: string };

export interface PropertyValueAlias extends AliasValues {
    id: number;
}

const aliasesUrl = '/api/property/aliases/';

export const listPropertyAliases = async (): Promise<PropertyValueAlias[]> =>
    fetchDataAutoRetry(aliasesUrl, {}, 'GET') as Promise<PropertyValueAlias[]>;

export const savePropertyAlias = async (values: AliasValues, id?: number): Promise<PropertyValueAlias> =>
    fetchDataAutoRetry(id === undefined ? aliasesUrl : `${aliasesUrl}${id}/`, values, id === undefined ? 'POST' : 'PUT') as Promise<PropertyValueAlias>;

export const deletePropertyAlias = async (id: number): Promise<void> => {
    await fetchDataAutoRetry(`${aliasesUrl}${id}/`, {}, 'DELETE');
};

export async function normalizePropertyValues(properties: ImageProperty[]): Promise<ImageProperty[]> {
    if (!properties.length) return properties;
    const response = await fetchDataAutoRetry('/api/property/normalize/', { properties }) as { properties: ImageProperty[] };
    return response.properties;
}

export function propertyAliasErrorMessage(error: unknown, fallback: string) {
    if (error instanceof ResponseWithError && typeof error.data?.message === 'string' && !error.data.message.startsWith('<')) {
        return error.data.message;
    }
    return fallback;
}
