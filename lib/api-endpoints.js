"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var api_endpoints_exports = {};
__export(api_endpoints_exports, {
  deleteCommentApi: () => deleteCommentApi,
  deleteCommentReactionsApi: () => deleteCommentReactionsApi,
  deleteDevResourcesApi: () => deleteDevResourcesApi,
  deleteWebhookApi: () => deleteWebhookApi,
  getCommentReactionsApi: () => getCommentReactionsApi,
  getCommentsApi: () => getCommentsApi,
  getComponentApi: () => getComponentApi,
  getComponentSetApi: () => getComponentSetApi,
  getDevResourcesApi: () => getDevResourcesApi,
  getFileApi: () => getFileApi,
  getFileComponentSetsApi: () => getFileComponentSetsApi,
  getFileComponentsApi: () => getFileComponentsApi,
  getFileMetaApi: () => getFileMetaApi,
  getFileNodesApi: () => getFileNodesApi,
  getFileStylesApi: () => getFileStylesApi,
  getFileVersionsApi: () => getFileVersionsApi,
  getFolderFilesApi: () => getFolderFilesApi,
  getFolderFoldersApi: () => getFolderFoldersApi,
  getFolderMetaApi: () => getFolderMetaApi,
  getImageFillsApi: () => getImageFillsApi,
  getImagesApi: () => getImagesApi,
  getLibraryAnalyticsComponentActionsApi: () => getLibraryAnalyticsComponentActionsApi,
  getLibraryAnalyticsComponentUsagesApi: () => getLibraryAnalyticsComponentUsagesApi,
  getLibraryAnalyticsStyleActionsApi: () => getLibraryAnalyticsStyleActionsApi,
  getLibraryAnalyticsStyleUsagesApi: () => getLibraryAnalyticsStyleUsagesApi,
  getLibraryAnalyticsVariableActionsApi: () => getLibraryAnalyticsVariableActionsApi,
  getLibraryAnalyticsVariableUsagesApi: () => getLibraryAnalyticsVariableUsagesApi,
  getLocalVariablesApi: () => getLocalVariablesApi,
  getOEmbedApi: () => getOEmbedApi,
  getProjectFilesApi: () => getProjectFilesApi,
  getPublishedVariablesApi: () => getPublishedVariablesApi,
  getStyleApi: () => getStyleApi,
  getTeamComponentSetsApi: () => getTeamComponentSetsApi,
  getTeamComponentsApi: () => getTeamComponentsApi,
  getTeamFoldersApi: () => getTeamFoldersApi,
  getTeamProjectsApi: () => getTeamProjectsApi,
  getTeamStylesApi: () => getTeamStylesApi,
  getTeamWebhooksApi: () => getTeamWebhooksApi,
  getUserMeApi: () => getUserMeApi,
  getWebhookApi: () => getWebhookApi,
  getWebhookRequestsApi: () => getWebhookRequestsApi,
  getWebhooksApi: () => getWebhooksApi,
  postCommentApi: () => postCommentApi,
  postCommentReactionApi: () => postCommentReactionApi,
  postDevResourcesApi: () => postDevResourcesApi,
  postVariablesApi: () => postVariablesApi,
  postWebhookApi: () => postWebhookApi,
  putDevResourcesApi: () => putDevResourcesApi,
  putWebhookApi: () => putWebhookApi
});
module.exports = __toCommonJS(api_endpoints_exports);
var import_config = require("./config");
var import_utils = require("./utils");
function getFileApi(pathParams, queryParams) {
  const encodedQueryParams = (0, import_utils.toQueryParams)(queryParams);
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/files/${pathParams.file_key}?${encodedQueryParams}`);
}
function getFileNodesApi(pathParams, queryParams) {
  const encodedQueryParams = (0, import_utils.toQueryParams)(queryParams);
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/files/${pathParams.file_key}/nodes?${encodedQueryParams}`);
}
function getFileMetaApi(pathParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/files/${pathParams.file_key}/meta`);
}
function getImagesApi(pathParams, queryParams) {
  const encodedQueryParams = (0, import_utils.toQueryParams)(queryParams);
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/images/${pathParams.file_key}?${encodedQueryParams}`);
}
function getImageFillsApi(pathParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/files/${pathParams.file_key}/images`);
}
function getCommentsApi(pathParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/files/${pathParams.file_key}/comments`);
}
function postCommentApi(pathParams, requestBody) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/files/${pathParams.file_key}/comments`, {
    method: "POST",
    data: requestBody
  });
}
function deleteCommentApi(pathParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/files/${pathParams.file_key}/comments/${pathParams.comment_id}`, {
    method: "DELETE",
    data: ""
  });
}
function getCommentReactionsApi(pathParams, queryParams) {
  const encodedQueryParams = (0, import_utils.toQueryParams)(queryParams);
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/files/${pathParams.file_key}/comments/${pathParams.comment_id}/reactions?${encodedQueryParams}`);
}
function postCommentReactionApi(pathParams, requestBody) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/files/${pathParams.file_key}/comments/${pathParams.comment_id}/reactions`, {
    method: "POST",
    data: requestBody
  });
}
function deleteCommentReactionsApi(pathParams, queryParams) {
  const encodedQueryParams = (0, import_utils.toQueryParams)(queryParams);
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/files/${pathParams.file_key}/comments/${pathParams.comment_id}/reactions?${encodedQueryParams}`, {
    method: "DELETE",
    data: ""
  });
}
function getUserMeApi() {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/me`);
}
function getFileVersionsApi(pathParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/files/${pathParams.file_key}/versions`);
}
function getTeamProjectsApi(pathParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/teams/${pathParams.team_id}/projects`);
}
function getProjectFilesApi(pathParams, queryParams) {
  const encodedQueryParams = (0, import_utils.toQueryParams)(queryParams);
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/projects/${pathParams.project_id}/files?${encodedQueryParams}`);
}
function getTeamFoldersApi(pathParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER_FOLDERS}/teams/${pathParams.team_id}/folders`);
}
function getFolderFoldersApi(pathParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER_FOLDERS}/folders/${pathParams.folder_id}/folders`);
}
function getFolderFilesApi(pathParams, queryParams) {
  const encodedQueryParams = (0, import_utils.toQueryParams)(queryParams);
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER_FOLDERS}/folders/${pathParams.folder_id}/files?${encodedQueryParams}`);
}
function getFolderMetaApi(pathParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER_FOLDERS}/folders/${pathParams.folder_id}/meta`);
}
function getTeamComponentsApi(pathParams, queryParams) {
  const encodedQueryParams = (0, import_utils.toQueryParams)(queryParams);
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/teams/${pathParams.team_id}/components?${encodedQueryParams}`);
}
function getFileComponentsApi(pathParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/files/${pathParams.file_key}/components`);
}
function getComponentApi(pathParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/components/${pathParams.key}`);
}
function getTeamComponentSetsApi(pathParams, queryParams) {
  const encodedQueryParams = (0, import_utils.toQueryParams)(queryParams);
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/teams/${pathParams.team_id}/component_sets?${encodedQueryParams}`);
}
function getFileComponentSetsApi(pathParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/files/${pathParams.file_key}/component_sets`);
}
function getComponentSetApi(pathParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/component_sets/${pathParams.key}`);
}
function getTeamStylesApi(pathParams, queryParams) {
  const encodedQueryParams = (0, import_utils.toQueryParams)(queryParams);
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/teams/${pathParams.team_id}/styles?${encodedQueryParams}`);
}
function getFileStylesApi(pathParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/files/${pathParams.file_key}/styles`);
}
function getStyleApi(pathParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/styles/${pathParams.key}`);
}
function getWebhooksApi(queryParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER_WEBHOOKS}/webhooks?${(0, import_utils.toQueryParams)(queryParams)}`);
}
function getWebhookApi(pathParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER_WEBHOOKS}/webhooks/${pathParams.webhook_id}`);
}
function postWebhookApi(requestBody) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER_WEBHOOKS}/webhooks`, {
    method: "POST",
    data: requestBody
  });
}
function putWebhookApi(pathParams, requestBody) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER_WEBHOOKS}/webhooks/${pathParams.webhook_id}`, {
    method: "PUT",
    data: requestBody
  });
}
function deleteWebhookApi(pathParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER_WEBHOOKS}/webhooks/${pathParams.webhook_id}`, {
    method: "DELETE",
    data: ""
  });
}
function getTeamWebhooksApi(pathParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER_WEBHOOKS}/teams/${pathParams.team_id}/webhooks`);
}
function getWebhookRequestsApi(pathParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER_WEBHOOKS}/webhooks/${pathParams.webhook_id}/requests`);
}
function getLocalVariablesApi(pathParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/files/${pathParams.file_key}/variables/local`);
}
function getPublishedVariablesApi(pathParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/files/${pathParams.file_key}/variables/published`);
}
function postVariablesApi(pathParams, requestBody) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/files/${pathParams.file_key}/variables`, {
    method: "POST",
    data: requestBody
  });
}
function getDevResourcesApi(pathParams, queryParams) {
  const encodedQueryParams = (0, import_utils.toQueryParams)(queryParams);
  const url = `${import_config.API_DOMAIN}/${import_config.API_VER}/files/${pathParams.file_key}/dev_resources`;
  return this.request(encodedQueryParams ? `${url}?${encodedQueryParams}` : url);
}
function postDevResourcesApi(requestBody) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/dev_resources`, {
    method: "POST",
    data: requestBody
  });
}
function putDevResourcesApi(requestBody) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/dev_resources`, {
    method: "PUT",
    data: requestBody
  });
}
function deleteDevResourcesApi(pathParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/files/${pathParams.file_key}/dev_resources/${pathParams.dev_resource_id}`, {
    method: "DELETE",
    data: ""
  });
}
function getLibraryAnalyticsComponentActionsApi(pathParams, queryParams) {
  const encodedQueryParams = (0, import_utils.toQueryParams)(queryParams);
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/analytics/libraries/${pathParams.file_key}/component/actions?${encodedQueryParams}`);
}
function getLibraryAnalyticsComponentUsagesApi(pathParams, queryParams) {
  const encodedQueryParams = (0, import_utils.toQueryParams)(queryParams);
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/analytics/libraries/${pathParams.file_key}/component/usages?${encodedQueryParams}`);
}
function getLibraryAnalyticsStyleActionsApi(pathParams, queryParams) {
  const encodedQueryParams = (0, import_utils.toQueryParams)(queryParams);
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/analytics/libraries/${pathParams.file_key}/style/actions?${encodedQueryParams}`);
}
function getLibraryAnalyticsStyleUsagesApi(pathParams, queryParams) {
  const encodedQueryParams = (0, import_utils.toQueryParams)(queryParams);
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/analytics/libraries/${pathParams.file_key}/style/usages?${encodedQueryParams}`);
}
function getLibraryAnalyticsVariableActionsApi(pathParams, queryParams) {
  const encodedQueryParams = (0, import_utils.toQueryParams)(queryParams);
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/analytics/libraries/${pathParams.file_key}/variable/actions?${encodedQueryParams}`);
}
function getLibraryAnalyticsVariableUsagesApi(pathParams, queryParams) {
  const encodedQueryParams = (0, import_utils.toQueryParams)(queryParams);
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/analytics/libraries/${pathParams.file_key}/variable/usages?${encodedQueryParams}`);
}
function getOEmbedApi(queryParams) {
  return this.request(`${import_config.API_DOMAIN}/${import_config.API_VER}/oembed?${(0, import_utils.toQueryParams)(queryParams)}`);
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  deleteCommentApi,
  deleteCommentReactionsApi,
  deleteDevResourcesApi,
  deleteWebhookApi,
  getCommentReactionsApi,
  getCommentsApi,
  getComponentApi,
  getComponentSetApi,
  getDevResourcesApi,
  getFileApi,
  getFileComponentSetsApi,
  getFileComponentsApi,
  getFileMetaApi,
  getFileNodesApi,
  getFileStylesApi,
  getFileVersionsApi,
  getFolderFilesApi,
  getFolderFoldersApi,
  getFolderMetaApi,
  getImageFillsApi,
  getImagesApi,
  getLibraryAnalyticsComponentActionsApi,
  getLibraryAnalyticsComponentUsagesApi,
  getLibraryAnalyticsStyleActionsApi,
  getLibraryAnalyticsStyleUsagesApi,
  getLibraryAnalyticsVariableActionsApi,
  getLibraryAnalyticsVariableUsagesApi,
  getLocalVariablesApi,
  getOEmbedApi,
  getProjectFilesApi,
  getPublishedVariablesApi,
  getStyleApi,
  getTeamComponentSetsApi,
  getTeamComponentsApi,
  getTeamFoldersApi,
  getTeamProjectsApi,
  getTeamStylesApi,
  getTeamWebhooksApi,
  getUserMeApi,
  getWebhookApi,
  getWebhookRequestsApi,
  getWebhooksApi,
  postCommentApi,
  postCommentReactionApi,
  postDevResourcesApi,
  postVariablesApi,
  postWebhookApi,
  putDevResourcesApi,
  putWebhookApi
});
