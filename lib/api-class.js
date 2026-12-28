"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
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
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var api_class_exports = {};
__export(api_class_exports, {
  Api: () => Api,
  oAuthLink: () => oAuthLink,
  oAuthToken: () => oAuthToken
});
module.exports = __toCommonJS(api_class_exports);
var ApiEndpoints = __toESM(require("./api-endpoints"));
var import_utils = require("./utils");
var import_axios = __toESM(require("axios"));
class Api {
  constructor(params) {
    this.appendHeaders = (headers) => {
      if (this.personalAccessToken) headers["X-Figma-Token"] = this.personalAccessToken;
      if (this.oAuthToken) headers["Authorization"] = `Bearer ${this.oAuthToken}`;
    };
    this.request = (url, opts) => {
      const headers = {};
      this.appendHeaders(headers);
      const axiosParams = {
        url,
        ...opts,
        headers
      };
      return (0, import_axios.default)(axiosParams).then((response) => response.data).catch((error) => {
        throw new import_utils.ApiError(error);
      });
    };
    this.getFile = ApiEndpoints.getFileApi;
    this.getFileNodes = ApiEndpoints.getFileNodesApi;
    this.getFileMeta = ApiEndpoints.getFileMetaApi;
    this.getImages = ApiEndpoints.getImagesApi;
    this.getImageFills = ApiEndpoints.getImageFillsApi;
    this.getComments = ApiEndpoints.getCommentsApi;
    this.postComment = ApiEndpoints.postCommentApi;
    this.deleteComment = ApiEndpoints.deleteCommentApi;
    this.getCommentReactions = ApiEndpoints.getCommentReactionsApi;
    this.postCommentReaction = ApiEndpoints.postCommentReactionApi;
    this.deleteCommentReactions = ApiEndpoints.deleteCommentReactionsApi;
    this.getUserMe = ApiEndpoints.getUserMeApi;
    this.getFileVersions = ApiEndpoints.getFileVersionsApi;
    /** @deprecated Use getTeamFolders instead. */
    this.getTeamProjects = ApiEndpoints.getTeamProjectsApi;
    /** @deprecated Use getFolderFiles instead. */
    this.getProjectFiles = ApiEndpoints.getProjectFilesApi;
    this.getTeamFolders = ApiEndpoints.getTeamFoldersApi;
    this.getFolderFolders = ApiEndpoints.getFolderFoldersApi;
    this.getFolderFiles = ApiEndpoints.getFolderFilesApi;
    this.getFolderMeta = ApiEndpoints.getFolderMetaApi;
    this.getTeamComponents = ApiEndpoints.getTeamComponentsApi;
    this.getFileComponents = ApiEndpoints.getFileComponentsApi;
    this.getComponent = ApiEndpoints.getComponentApi;
    this.getTeamComponentSets = ApiEndpoints.getTeamComponentSetsApi;
    this.getFileComponentSets = ApiEndpoints.getFileComponentSetsApi;
    this.getComponentSet = ApiEndpoints.getComponentSetApi;
    this.getTeamStyles = ApiEndpoints.getTeamStylesApi;
    this.getFileStyles = ApiEndpoints.getFileStylesApi;
    this.getStyle = ApiEndpoints.getStyleApi;
    this.getWebhooks = ApiEndpoints.getWebhooksApi;
    this.getWebhook = ApiEndpoints.getWebhookApi;
    this.postWebhook = ApiEndpoints.postWebhookApi;
    this.putWebhook = ApiEndpoints.putWebhookApi;
    this.deleteWebhook = ApiEndpoints.deleteWebhookApi;
    /** @deprecated Use getWebhooks({ context: 'team', context_id: team_id }) instead. */
    this.getTeamWebhooks = ApiEndpoints.getTeamWebhooksApi;
    this.getWebhookRequests = ApiEndpoints.getWebhookRequestsApi;
    this.getLocalVariables = ApiEndpoints.getLocalVariablesApi;
    this.getPublishedVariables = ApiEndpoints.getPublishedVariablesApi;
    this.postVariables = ApiEndpoints.postVariablesApi;
    this.getDevResources = ApiEndpoints.getDevResourcesApi;
    this.postDevResources = ApiEndpoints.postDevResourcesApi;
    this.putDevResources = ApiEndpoints.putDevResourcesApi;
    this.deleteDevResources = ApiEndpoints.deleteDevResourcesApi;
    this.getLibraryAnalyticsComponentActions = ApiEndpoints.getLibraryAnalyticsComponentActionsApi;
    this.getLibraryAnalyticsComponentUsages = ApiEndpoints.getLibraryAnalyticsComponentUsagesApi;
    this.getLibraryAnalyticsStyleActions = ApiEndpoints.getLibraryAnalyticsStyleActionsApi;
    this.getLibraryAnalyticsStyleUsages = ApiEndpoints.getLibraryAnalyticsStyleUsagesApi;
    this.getLibraryAnalyticsVariableActions = ApiEndpoints.getLibraryAnalyticsVariableActionsApi;
    this.getLibraryAnalyticsVariableUsages = ApiEndpoints.getLibraryAnalyticsVariableUsagesApi;
    this.getOEmbed = ApiEndpoints.getOEmbedApi;
    if ("personalAccessToken" in params) {
      this.personalAccessToken = params.personalAccessToken;
    }
    if ("oAuthToken" in params) {
      this.oAuthToken = params.oAuthToken;
    }
  }
}
function oAuthLink(client_id, redirect_uri, scope, state, response_type) {
  const queryParams = (0, import_utils.toQueryParams)({
    client_id,
    redirect_uri,
    scope: Array.isArray(scope) ? scope.join(" ") : scope,
    state,
    response_type
  });
  return `https://www.figma.com/oauth?${queryParams}`;
}
async function oAuthToken(client_id, client_secret, redirect_uri, code, grant_type) {
  const headers = {
    "Authorization": `Basic ${Buffer.from(`${client_id}:${client_secret}`).toString("base64")}`
  };
  const queryParams = (0, import_utils.toQueryParams)({
    redirect_uri,
    code,
    grant_type
  });
  const url = `https://api.figma.com/v1/oauth/token?${queryParams}`;
  try {
    const res = await import_axios.default.post(url, null, {
      headers,
      validateStatus: (status) => status === 200
    });
    return res.data;
  } catch (error) {
    if (import_axios.default.isAxiosError(error)) throw new import_utils.ApiError(error);
    throw error;
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Api,
  oAuthLink,
  oAuthToken
});
