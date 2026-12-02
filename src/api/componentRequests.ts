import { fetchDataAutoRetry } from "@/api/token";
import type { TokenResponse } from "@/api/token";
import type { PhotoLocation } from './location';

export interface BackupRecord {
    timestamp: string;
    comment: string;
}

export interface SearchHintResponse {
    keywords: string[];
    properties: string[];
}

export interface ImgInfo {
    src: string;
    title: string;
}

export interface TypeStatistics {
    type: string;
    totalAmount: number;
    lastYearAmount: number;
    lastMonthAmount: number;
}

export interface StatResponse {
    overall: {
        totalAmount: number;
        lastYearAmount: number;
        lastMonthAmount: number;
    };
    types: Array<TypeStatistics>;
    overallExpanded: {
        totalAmount: number;
        lastYearAmount: number;
        lastMonthAmount: number;
    };
    typesExpanded: Array<TypeStatistics>;
}

export interface PropertyDistributionOption {
    name: string;
    count: number;
    valueCount: number;
}

export interface PropertyDistributionSample {
    src: string;
    title: string;
    date: string;
    isCollection: boolean;
}

export interface PropertyDistributionValue {
    value: string;
    count: number;
    percentage: number;
    samples: PropertyDistributionSample[];
}

export interface PropertyDistributionResponse {
    property: string;
    searchKey: string;
    properties: PropertyDistributionOption[];
    summary: {
        totalPictures: number;
        totalAssignments: number;
        valueCount: number;
    };
    values: PropertyDistributionValue[];
    other: {
        count: number;
        percentage: number;
        valueCount: number;
    } | null;
}

export interface DiaryItem {
    id: number;
    date: string;
    text: string;
}

export interface DiarySearchLatestParams {
    page: number;
    pageSize: number;
    orderBy: string;
    order: string;
}

export interface DiarySearchResponse {
    textList?: DiaryItem[];
    [key: string]: unknown;
}

export interface DiarySearchParams {
    searchKey: string;
    dateFrom: string;
    dateTo: string;
    orderBy: string;
    order: string;
    page: number;
    pageSize: number;
}

export interface DiarySearchOverviewResponse {
    totalPage: number;
    totalItems: number;
    textList: DiaryItem[];
}

export interface SavedSearchItem {
    name: string;
    id: number;
}

export interface ImageProperty {
    name: string;
    value: string;
}

export interface CollectionItem {
    image_href: string;
    sort_order: number;
    liked: boolean;
    title?: string;
    date?: string;
    collection_href?: string;
    collection_title?: string;
}

export interface CollectionSearchItem {
    src: string;
    title: string;
    date: string;
    itemCount: number;
}

export interface CollectionSearchResponse {
    items: CollectionSearchItem[];
    total: number;
    totalPage: number;
    page: number;
    pageSize: number;
}

export interface ImageUsagePost {
    id: number;
    title: string;
    date: string;
    status: string;
    kind: string;
    role: string;
}

export interface ImageData {
    location?: PhotoLocation | null;
    src: string;
    title: string;
    date: string;
    text: string;
    keywords?: Array<string>;
    properties?: Array<ImageProperty>;
    is_collection?: boolean;
    items?: CollectionItem[];
    usedInPosts?: ImageUsagePost[];
}

export interface OcrMissionItem {
    src: string;
    status: string;
}

export interface MessageData {
    id?: number;
    type: string;
    text: string;
    level: string;
    timestamp: string;
    status: string;
    link?: string;
    replacesType?: boolean;
}

export interface SearchRequest {
    searchKey: string;
    page: number;
    dateFrom: string;
    dateTo: string;
    byName: boolean;
    byFullText: boolean;
    orderBy: string;
    order: string;
    pageSize: number;
    keywords: string[];
    properties: Array<{ name: string; value: string }>;
    excludedKeywords: string[];
    excludedProperties: Array<{ name: string; value: string }>;
    propertiesPrecise?: boolean;
}

export interface SavedSearchParams {
    searchword: string;
    dateFrom: string;
    dateTo: string;
    searchByTitle: boolean;
    searchByContent: boolean;
    sortBy: string;
    sortOrder: string;
    keywords: string[];
    properties: Array<{ name: string; value: string }>;
    excludedKeywords: string[];
    excludedProperties: Array<{ name: string; value: string }>;
    propertiesPrecise?: boolean;
}

export interface SearchResponse {
    totalPage: number;
    total: number;
    hrefList: Array<{ src: string; title: string; date: string; is_collection?: boolean }>;
}

export interface LoginRequest {
    username: string;
    password: string;
}

export interface ImageUploadResponse {
    md5: string;
    message?: string;
}

export interface ImagePredictResponse {
    keywords: string[];
    properties: Array<{ name: string; value: string }>;
}

export type TimelineGranularity = 'day' | 'month' | 'year';

export interface TimelineTitleRelation {
    word: string;
    count: number;
}

export interface TimelineKeywordRelation {
    keyword: string;
    count: number;
}

export interface TimelinePropertyRelation {
    propertyName: string;
    value: string;
    count: number;
}

export interface TimelineSummary {
    matchedImageCount: number;
    bucketCount: number;
    firstDate: string | null;
    lastDate: string | null;
    topTitleRelations: TimelineTitleRelation[];
    topKeywordRelations: TimelineKeywordRelation[];
    topPropertyRelations: TimelinePropertyRelation[];
}

export interface TimelineBucket {
    period: string;
    startDate: string;
    endDate: string;
    matchedImageCount: number;
    titleRelations: TimelineTitleRelation[];
    keywordRelations: TimelineKeywordRelation[];
    propertyRelations: TimelinePropertyRelation[];
    sampleTitles: string[];
}

export interface TimelineReportRequest {
    word: string;
    granularity?: TimelineGranularity;
    topN?: number;
    match_mode?: 'title_keyword_property' | 'title_only';
}

export interface TimelineReportResponse {
    word: string;
    granularity: TimelineGranularity;
    summary: TimelineSummary;
    timeline: TimelineBucket[];
}

export interface HomeDiscoveryPicture {
    src: string;
    title: string;
    date: string;
    isCollection: boolean;
    keywords: string[];
    properties: ImageProperty[];
    distanceDays?: number;
}

export interface HomeDiscoveryDiary {
    id: number;
    date: string;
    text: string;
    preview: string;
    distanceDays?: number;
}

export interface HomeDiscoveryHeroStats {
    matchedPictures: number;
    matchedDiaries: number;
    yearRange: number[];
}

export interface HomeDiscoveryHeroModule {
    type: string;
    title: string;
    subtitle: string;
    windowDays: number;
    exactMatch: boolean;
    stats: HomeDiscoveryHeroStats;
    pictures: HomeDiscoveryPicture[];
    diaries: HomeDiscoveryDiary[];
    empty: boolean;
}

export interface HomeDiscoveryTheme {
    kind: string;
    label: string;
    relatedCount: number;
    propertyName?: string;
    propertyValue?: string;
}

export interface HomeDiscoveryRemixModule {
    type: string;
    title: string;
    subtitle: string;
    empty: boolean;
    theme: HomeDiscoveryTheme;
    anchor: HomeDiscoveryPicture | null;
    pictures: HomeDiscoveryPicture[];
    diaries: HomeDiscoveryDiary[];
}

export interface HomeDiscoveryDigestStats {
    totalPictures: number;
    picturesThisMonth: number;
    diariesThisMonth: number;
    daysSinceLastDiary: number | null;
    blankPictures: number;
    unreadMessages: number;
    lastBackupAt: string | null;
}

export interface HomeDiscoveryTopKeyword {
    keyword: string;
    count: number;
}

export interface HomeDiscoveryReminder {
    text: string;
    severity?: string;
    link?: string;
}

export interface HomeDiscoveryDigestModule {
    type: string;
    title: string;
    subtitle: string;
    stats: HomeDiscoveryDigestStats;
    topKeywords: HomeDiscoveryTopKeyword[];
    highlights: string[];
    reminders: HomeDiscoveryReminder[];
}

export interface HomeDiscoveryResponse {
    generatedAt: string;
    modules: {
        hero: HomeDiscoveryHeroModule;
        remix: HomeDiscoveryRemixModule;
        digest: HomeDiscoveryDigestModule;
    };
}

export const getBackupList = async (): Promise<BackupRecord[]> => {
    return fetchDataAutoRetry('/api/backup/list/', {}, 'GET') as Promise<BackupRecord[]>;
};

export const createBackup = async (comment?: string): Promise<void> => {
    await fetchDataAutoRetry('/api/backup/create/', { comment }, 'POST');
};

export const deleteBackup = async (timestamp: string): Promise<void> => {
    await fetchDataAutoRetry('/api/backup/delete/', { timestamp }, 'POST');
};

export const getBackupDownloadUrl = (timestamp: string, token: string): string => {
    return `/api/backup/download/?timestamp=${timestamp}&token=${token}`;
};

export const getSearchHints = async (): Promise<SearchHintResponse> => {
    return fetchDataAutoRetry('/api/searchhint/', {}, 'GET') as Promise<SearchHintResponse>;
};

export const generateTips = async (): Promise<unknown> => {
    return fetchDataAutoRetry('/api/generatetips/', {}, 'GET') as Promise<unknown>;
};

export const getRandomImageInfo = async (keyword?: string, includeCollections = false): Promise<ImgInfo> => {
    const params = new URLSearchParams();
    if (keyword) params.set('keyword', keyword);
    if (includeCollections) params.set('includeCollections', 'true');
    const qs = params.toString();
    const url = qs ? `/api/random/?${qs}` : '/api/random/';
    return fetchDataAutoRetry(url, {}, 'GET') as Promise<ImgInfo>;
};

export const getStatistics = async (): Promise<StatResponse> => {
    return fetchDataAutoRetry('/api/statistics/', {}, 'GET') as Promise<StatResponse>;
};

export const getPropertyDistribution = async (
    propertyName = '',
    searchKey = '',
    limit = 10,
    samples = 4,
): Promise<PropertyDistributionResponse> => {
    const params = new URLSearchParams({
        limit: String(limit),
        samples: String(samples),
    });
    if (propertyName) {
        params.set('property', propertyName);
    }
    if (searchKey) {
        params.set('searchKey', searchKey);
    }
    return fetchDataAutoRetry(
        `/api/report/property-distribution/?${params.toString()}`,
        {},
        'GET',
    ) as Promise<PropertyDistributionResponse>;
};

export const searchDiary = async (params: DiarySearchLatestParams): Promise<DiarySearchResponse> => {
    return fetchDataAutoRetry('/api/diary/search/', params, 'POST') as Promise<DiarySearchResponse>;
};

export const searchDiaryOverview = async (params: DiarySearchParams): Promise<DiarySearchOverviewResponse> => {
    return fetchDataAutoRetry('/api/diary/search/', params, 'POST') as Promise<DiarySearchOverviewResponse>;
};

export const createDiary = async (data: { date: string; text: string }): Promise<void> => {
    await fetchDataAutoRetry('/api/diary/new/', data, 'POST');
};

export const updateDiary = async (data: { id: number; date: string; text: string }): Promise<void> => {
    await fetchDataAutoRetry('/api/diary/edit/', data, 'POST');
};

export const deleteDiaryById = async (id: number): Promise<void> => {
    await fetchDataAutoRetry('/api/diary/delete/', { id }, 'POST');
};

export const getImageDetail = async (src: string): Promise<ImageData> => {
    return fetchDataAutoRetry('/api/image/get/', { src }, 'POST') as Promise<ImageData>;
};

export const getKeywordList = async (src: string): Promise<string[]> => {
    return fetchDataAutoRetry('/api/keyword/list/', { src }, 'POST') as Promise<string[]>;
};

export const getPropertyList = async (src: string): Promise<ImageProperty[]> => {
    return fetchDataAutoRetry('/api/property/list/', { src }, 'POST') as Promise<ImageProperty[]>;
};

export const setImageInfo = async (data: { src: string; title: string; date: string; location?: PhotoLocation | null }): Promise<void> => {
    await fetchDataAutoRetry('/api/image/set/', data, 'POST');
};

export const setImageText = async (data: { src: string; text: string }): Promise<void> => {
    await fetchDataAutoRetry('/api/text/set/', data, 'POST');
};

export const createOcrMission = async (src: string): Promise<void> => {
    await fetchDataAutoRetry('/api/ocrmission/new/', { src }, 'POST');
};

export const createKeyword = async (src: string, keyword: string): Promise<void> => {
    await fetchDataAutoRetry('/api/keyword/create/', { src, keyword }, 'POST');
};

export const deleteKeyword = async (src: string, keyword: string): Promise<void> => {
    await fetchDataAutoRetry('/api/keyword/delete/', { src, keyword }, 'POST');
};

export const createProperty = async (src: string, name: string, value: string): Promise<void> => {
    await fetchDataAutoRetry('/api/property/create/', { src, name, value }, 'POST');
};

export const deleteProperty = async (src: string, name: string, value: string): Promise<void> => {
    await fetchDataAutoRetry('/api/property/delete/', { src, name, value }, 'POST');
};

export const getOcrMissionList = async (): Promise<OcrMissionItem[]> => {
    return fetchDataAutoRetry('/api/ocrmission/get/', {}, 'GET') as Promise<OcrMissionItem[]>;
};

export const newOcrMission = async (src: string): Promise<void> => {
    await fetchDataAutoRetry('/api/ocrmission/new/', { src }, 'POST');
}

export const cleanOcrMissionList = async (): Promise<void> => {
    await fetchDataAutoRetry('/api/ocrmission/clean/', {}, 'POST');
};

export const resetOcrMission = async (src: string): Promise<void> => {
    await fetchDataAutoRetry('/api/ocrmission/reset/', { src }, 'POST');
};

export const executeOcrMission = async (src: string): Promise<void> => {
    await fetchDataAutoRetry('/api/ocrmission/execute/', { src }, 'POST');
};

export const executeAllOcrMissions = async (): Promise<void> => {
    await fetchDataAutoRetry('/api/ocrmission/executeall/', {}, 'POST');
};

export const markMessageRead = async (id?: number): Promise<void> => {
    await fetchDataAutoRetry('/api/message/read/', { id }, 'POST');
};

export const clearReadMessages = async (): Promise<void> => {
    await fetchDataAutoRetry('/api/message/clear_read/', {}, 'POST');
};

export const getMessageList = async (): Promise<MessageData[]> => {
    return fetchDataAutoRetry('/api/message/list/', {}, 'POST') as Promise<MessageData[]>;
};

export const createMessageStream = (token: string, afterId?: number): EventSource => {
    const params = new URLSearchParams({ token });
    if (afterId !== undefined) params.set('after', String(afterId));
    return new EventSource(`/api/message/stream/?${params}`);
};

export const searchImages = async (params: SearchRequest): Promise<SearchResponse> => {
    return fetchDataAutoRetry('/api/search/', params, 'POST') as Promise<SearchResponse>;
};

export const deleteImage = async (src: string): Promise<void> => {
    await fetchDataAutoRetry('/api/image/delete/', { src }, 'POST');
};

export const uploadImage = async (formData: FormData): Promise<ImageUploadResponse> => {
    return fetchDataAutoRetry('/api/image/new/', formData, 'POST', false) as Promise<ImageUploadResponse>;
};

export const getSavedSearchList = async (): Promise<SavedSearchItem[]> => {
    return fetchDataAutoRetry('/api/savedsearch/list/', {}, 'GET') as Promise<SavedSearchItem[]>;
};

export const getSavedSearch = async (id: number): Promise<SavedSearchParams> => {
    return fetchDataAutoRetry('/api/savedsearch/get/', { id }, 'POST') as Promise<SavedSearchParams>;
};

export const createSavedSearch = async (name: string, params: SavedSearchParams): Promise<{ id: number }> => {
    return fetchDataAutoRetry('/api/savedsearch/create/', { name, searchparams: params }, 'POST') as Promise<{ id: number }>;
};

export const deleteSavedSearch = async (id: number): Promise<void> => {
    await fetchDataAutoRetry('/api/savedsearch/delete/', { id }, 'POST');
};

export const listUnprocessedImages = async (): Promise<string[]> => {
    return fetchDataAutoRetry('/api/image/listblanks/', {}, 'POST') as Promise<string[]>;
};

export const reprocessImage = async (src: string): Promise<void> => {
    await fetchDataAutoRetry('/api/image/reprocess/', { src }, 'POST');
};

export const predictImage = async (description: string): Promise<ImagePredictResponse> => {
    return fetchDataAutoRetry('/api/metadata/predict/', { description }, 'POST') as Promise<ImagePredictResponse>;
};

export const getTimelineReport = async (params: TimelineReportRequest): Promise<TimelineReportResponse> => {
    return fetchDataAutoRetry('/api/report/timeline/', {
        word: params.word,
        granularity: params.granularity ?? 'month',
        topN: params.topN ?? 2,
        match_mode: params.match_mode ?? 'title_keyword_property',
    }, 'POST') as Promise<TimelineReportResponse>;
};

export const getHomeDiscovery = async (): Promise<HomeDiscoveryResponse> => {
    return fetchDataAutoRetry('/api/home/discovery/', {}, 'GET') as Promise<HomeDiscoveryResponse>;
};

export const listUserDict = async (): Promise<string[]> => {
    return fetchDataAutoRetry('/api/userdict/list/', {}, 'POST') as Promise<string[]>;
}

export const addUserDict = async (word: string): Promise<void> => {
    await fetchDataAutoRetry('/api/userdict/create/', { word }, 'POST');
}

export const deleteUserDict = async (word: string): Promise<void> => {
    await fetchDataAutoRetry('/api/userdict/delete/', { word }, 'POST');
}

// === Collection APIs ===

export interface CollectionCreateRequest {
    title?: string;
    date?: string;
    keywords?: string[];
    properties?: Array<{ name: string; value: string }>;
}

export const createCollection = async (data: CollectionCreateRequest): Promise<{ status: string; href: string }> => {
    return fetchDataAutoRetry('/api/collection/create/', data, 'POST') as Promise<{ status: string; href: string }>;
};

export const addImageToCollection = async (src: string, imageFile: File, sourceProperties: ImageProperty[] = []): Promise<{ status: string; image_href: string; sort_order: number; properties?: ImageProperty[] }> => {
    const formData = new FormData();
    formData.append('src', src);
    formData.append('image', imageFile);
    if (sourceProperties.length) formData.append('sourceProperties', JSON.stringify(sourceProperties));
    return fetchDataAutoRetry('/api/collection/add/', formData, 'POST', false) as Promise<{ status: string; image_href: string; sort_order: number; properties?: ImageProperty[] }>;
};

export const removeImageFromCollection = async (src: string, image_href: string): Promise<{ status: string }> => {
    return fetchDataAutoRetry('/api/collection/remove/', { src, image_href }, 'POST') as Promise<{ status: string }>;
};

export const deleteCollection = async (src: string): Promise<{ status: string }> => {
    return fetchDataAutoRetry('/api/collection/delete/', { src }, 'POST') as Promise<{ status: string }>;
};

export const searchCollections = async (params: { searchKey?: string; page?: number; pageSize?: number }): Promise<CollectionSearchResponse> => {
    return fetchDataAutoRetry('/api/collection/search/', {
        searchKey: params.searchKey ?? '',
        page: params.page ?? 1,
        pageSize: params.pageSize ?? 24,
    }, 'POST') as Promise<CollectionSearchResponse>;
};

export const listCollectionImages = async (src: string): Promise<CollectionItem[]> => {
    return fetchDataAutoRetry('/api/collection/list/', { src }, 'POST') as Promise<CollectionItem[]>;
};

export const likeCollectionImage = async (src: string, image_href: string, liked: boolean): Promise<{ status: string, liked: boolean }> => {
    return fetchDataAutoRetry('/api/collection/like/', { src, image_href, liked }, 'POST') as Promise<{ status: string, liked: boolean }>;
};

export const mergeCollection = async (src: string[]): Promise<{ status: string; href: string }> => {
    return fetchDataAutoRetry('/api/collection/merge/', { src }, 'POST') as Promise<{ status: string; href: string }>;
};

export interface ReorderItem {
    image_href: string;
    sort_order: number;
}

export const reorderCollection = async (src: string, orders: ReorderItem[]): Promise<{ status: string }> => {
    return fetchDataAutoRetry('/api/collection/reorder/', { src, orders }, 'POST') as Promise<{ status: string }>;
};

export const loginWithPassword = async (payload: LoginRequest): Promise<TokenResponse> => {
    const response = await fetch('/api/token/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        throw new Error('Login failed');
    }

    return response.json() as Promise<TokenResponse>;
};
