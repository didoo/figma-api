import * as ApiEndpoints from './api-endpoints';
import { ApiError, ApiRequestMethod, toQueryParams } from './utils';

import axios, { AxiosError, AxiosRequestConfig, Method as AxiosMethod } from 'axios';

// The library sets the address, the method, the data and the headers of a request,
// and the methods return parsed JSON. These options could change them, so they are
// not taken from the caller.
const RESERVED_OPTIONS = [
    'url', 'baseURL', 'allowAbsoluteUrls', 'params', 'socketPath',
    'method',
    'data', 'transformRequest',
    'headers', 'auth', 'withXSRFToken', 'xsrfHeaderName', 'xsrfCookieName',
    'adapter', 'transport', 'env', 'beforeRedirect',
    'responseType',
] as const;

type ApiRequestOptions = Omit<AxiosRequestConfig, typeof RESERVED_OPTIONS[number]>;

export class Api {
    personalAccessToken?: string;
    oAuthToken?: string;
    requestOptions?: ApiRequestOptions;

    constructor(params: {
        personalAccessToken: string,
        requestOptions?: ApiRequestOptions,
    } | {
        oAuthToken: string,
        requestOptions?: ApiRequestOptions,
    }) {
        if ('personalAccessToken' in params) {
            this.personalAccessToken = params.personalAccessToken;
        }
        if ('oAuthToken' in params) {
            this.oAuthToken = params.oAuthToken;
        }
        this.requestOptions = params.requestOptions;
    }

    appendHeaders = (headers: { [x: string]: string }) => {
        if (this.personalAccessToken) headers['X-Figma-Token'] = this.personalAccessToken;
        if (this.oAuthToken) headers['Authorization'] =  `Bearer ${this.oAuthToken}`;
    }

    request: ApiRequestMethod = <T>(url: string, opts?: { method: AxiosMethod, data: AxiosRequestConfig["data"] }) => {
        const headers = {};
        this.appendHeaders(headers);

        const requestOptions: AxiosRequestConfig = { ...this.requestOptions };
        RESERVED_OPTIONS.forEach(option => delete requestOptions[option]);

        const axiosParams: AxiosRequestConfig = {
            ...requestOptions,
            url,
            ...opts,
            headers,
        };

        return axios<T>(axiosParams)
            .then(response => response.data)
            .catch((error: AxiosError) => {
                throw new ApiError(error);
            });
    };

    getFile = ApiEndpoints.getFileApi;
    getFileNodes = ApiEndpoints.getFileNodesApi;
    getFileMeta = ApiEndpoints.getFileMetaApi;
    getImages = ApiEndpoints.getImagesApi;
    getImageFills = ApiEndpoints.getImageFillsApi;
    getComments = ApiEndpoints.getCommentsApi;
    postComment = ApiEndpoints.postCommentApi;
    deleteComment = ApiEndpoints.deleteCommentApi;
    getCommentReactions = ApiEndpoints.getCommentReactionsApi;
    postCommentReaction = ApiEndpoints.postCommentReactionApi;
    deleteCommentReactions = ApiEndpoints.deleteCommentReactionsApi;
    getUserMe = ApiEndpoints.getUserMeApi;
    getFileVersions = ApiEndpoints.getFileVersionsApi;
    /** @deprecated Use getTeamFolders instead. */
    getTeamProjects = ApiEndpoints.getTeamProjectsApi;
    /** @deprecated Use getFolderFiles instead. */
    getProjectFiles = ApiEndpoints.getProjectFilesApi;
    getTeamFolders = ApiEndpoints.getTeamFoldersApi;
    getFolderFolders = ApiEndpoints.getFolderFoldersApi;
    getFolderFiles = ApiEndpoints.getFolderFilesApi;
    getFolderMeta = ApiEndpoints.getFolderMetaApi;
    getTeamComponents = ApiEndpoints.getTeamComponentsApi;
    getFileComponents = ApiEndpoints.getFileComponentsApi;
    getComponent = ApiEndpoints.getComponentApi;
    getTeamComponentSets = ApiEndpoints.getTeamComponentSetsApi;
    getFileComponentSets = ApiEndpoints.getFileComponentSetsApi;
    getComponentSet = ApiEndpoints.getComponentSetApi;
    getTeamStyles = ApiEndpoints.getTeamStylesApi;
    getFileStyles = ApiEndpoints.getFileStylesApi;
    getStyle = ApiEndpoints.getStyleApi;
    getWebhooks = ApiEndpoints.getWebhooksApi;
    getWebhook = ApiEndpoints.getWebhookApi;
    postWebhook = ApiEndpoints.postWebhookApi;
    putWebhook = ApiEndpoints.putWebhookApi;
    deleteWebhook = ApiEndpoints.deleteWebhookApi;
    /** @deprecated Use getWebhooks({ context: 'team', context_id: team_id }) instead. */
    getTeamWebhooks = ApiEndpoints.getTeamWebhooksApi;
    getWebhookRequests = ApiEndpoints.getWebhookRequestsApi;
    getLocalVariables = ApiEndpoints.getLocalVariablesApi;
    getPublishedVariables = ApiEndpoints.getPublishedVariablesApi;
    postVariables = ApiEndpoints.postVariablesApi;
    getDevResources = ApiEndpoints.getDevResourcesApi;
    postDevResources = ApiEndpoints.postDevResourcesApi;
    putDevResources = ApiEndpoints.putDevResourcesApi;
    deleteDevResources = ApiEndpoints.deleteDevResourcesApi;
    getLibraryAnalyticsComponentActions = ApiEndpoints.getLibraryAnalyticsComponentActionsApi;
    getLibraryAnalyticsComponentUsages = ApiEndpoints.getLibraryAnalyticsComponentUsagesApi;
    getLibraryAnalyticsStyleActions = ApiEndpoints.getLibraryAnalyticsStyleActionsApi;
    getLibraryAnalyticsStyleUsages = ApiEndpoints.getLibraryAnalyticsStyleUsagesApi;
    getLibraryAnalyticsVariableActions = ApiEndpoints.getLibraryAnalyticsVariableActionsApi;
    getLibraryAnalyticsVariableUsages = ApiEndpoints.getLibraryAnalyticsVariableUsagesApi;
    getOEmbed = ApiEndpoints.getOEmbedApi;
}

// see: https://www.figma.com/developers/api#auth-oauth2
export function oAuthLink(
    client_id: string,
    redirect_uri: string,
    scope: string | string[],
    state: string,
    response_type: 'code',
) {
    const queryParams = toQueryParams({
        client_id,
        redirect_uri,
        scope: Array.isArray(scope) ? scope.join(' ') : scope,
        state,
        response_type,
    });
    return `https://www.figma.com/oauth?${queryParams}`;
}

type OAuthTokenResponseData = {
    user_id: string,
    access_token: string,
    refresh_token: string,
    expires_in: number,
};

export async function oAuthToken(
    client_id: string,
    client_secret: string,
    redirect_uri: string,
    code: string,
    grant_type: 'authorization_code',
): Promise<OAuthTokenResponseData> {
    // see: https://www.figma.com/developers/api#update-oauth-credentials-handling
    const headers = {
        'Authorization': `Basic ${Buffer.from(`${client_id}:${client_secret}`).toString('base64')}`,
    };
    const queryParams = toQueryParams({
        redirect_uri,
        code,
        grant_type,
    });
    const url = `https://api.figma.com/v1/oauth/token?${queryParams}`;
    try {
        const res = await axios.post<OAuthTokenResponseData>(url, null, {
            headers,
            validateStatus: status => status === 200,
        });
        return res.data;
    } catch (error) {
        if (axios.isAxiosError(error)) throw new ApiError(error);
        throw error;
    }
}
