// 由 scripts/refresh-host-surface.mjs 生成 —— 请勿手改。
// 基线: dsh 0.4.0-alpha.1 / dsh-base 0.4.0-alpha.1（生成于 2026-12-24）
// 再生成: node scripts/refresh-host-surface.mjs --dsh <dsh 安装目录>
// 新鲜度门禁: node scripts/refresh-host-surface.mjs --check
//
// 数据来源（全部离线可读，不需要 harness checkout、不需要联网）：
//   dsh-cordis-host-runner/lib/types/api-catalog.js（0.4+；旧宿主为 dsh-tool-cordis）
//                                             —— 官方生成物，头注释自述与 docs/cordis-catalog
//                                                "cannot diverge"
//   dsh-base/cordis.patch.yml                 —— 宿主自带行 id
//   dsh/package.json                          —— 会被 preflight 判决的 peer 名
// 运行时服务键扫描嵌套与提升后的 @deepseek-ai 作用域，跟随符号链接。

export default {
  "generatedBy": "scripts/refresh-host-surface.mjs",
  "generatedAt": "2026-12-24",
  "baseline": {
    "dshInstall": "D:/DSH/deepseek-harness-master/apps/desktop/.desktop-build/development/project/node_modules/@deepseek-ai/dsh",
    "dshVersion": "0.4.0-alpha.1",
    "dshBaseVersion": "0.4.0-alpha.1",
    "appBootVersion": "0.4.0-alpha.1"
  },
  "counts": {
    "catalogServices": 140,
    "runtimeServices": 200,
    "inheritedCtx": 29,
    "events": 113,
    "harnessWaterfall": 26,
    "frameworkWaterfall": 1,
    "builtinRows": 108,
    "evaluatedPeers": 152
  },
  "services": [
    "actionCards",
    "agentDefaultModel",
    "agentLoop",
    "agentPresets",
    "agentTeams",
    "agents",
    "appCastOverlays",
    "approval",
    "attachments",
    "authorization",
    "auxiliaryModel",
    "browserUse",
    "claudeCodeMods",
    "cliAccounts",
    "clientModules",
    "commands",
    "compaction",
    "computerUse",
    "config",
    "configEditor",
    "connection",
    "connection:authentication",
    "connectorAccounts",
    "connectors",
    "cotTranslation",
    "credentials",
    "credentialsController",
    "cuaAccess",
    "cuaCompanionLauncher",
    "cuaPrograms",
    "deepseekAccount",
    "deepseekAuth",
    "deepseekChatImport",
    "deepseekLlmApiExtensions",
    "desktopFiles",
    "deviceHub",
    "directoryPicker",
    "directoryPickerController",
    "execHostOption",
    "execHostPolicy",
    "execHosts",
    "fileReferences",
    "fileUploads",
    "forge",
    "forgePanel",
    "forgeSession",
    "fs",
    "goals",
    "headlessStartup",
    "hmr",
    "im",
    "imConnector",
    "imConnectorController",
    "inspector",
    "jobController",
    "jobs",
    "liveshareShares",
    "llm",
    "lsp",
    "mcpAccounts",
    "mcpClientHost",
    "mcpManager",
    "mcpResources",
    "messageFeedback",
    "modelController",
    "officeKit",
    "otel",
    "permissionPresets",
    "piAiProviders",
    "planMode",
    "pluginManager",
    "pluginMarket",
    "pluginRecommendations",
    "pluginRegistryProbe",
    "productAnalytics",
    "productTelemetry",
    "profileContext",
    "ptcRuntime",
    "readAloud",
    "remoteAccess",
    "remoteConfig",
    "remoteConnection",
    "sandbox",
    "sandboxPolicy",
    "schedule",
    "sessionAutoResume",
    "sessionController",
    "sessionData",
    "sessionFeedback",
    "sessionLogDeepSeek",
    "sessionPersistence",
    "sessionProjectionCache",
    "sessionProjections",
    "sessionQuery",
    "sessionReferenceResolver",
    "sessionSkillCatalog",
    "sessionStatus",
    "sessionTelemetry",
    "sessionTitle",
    "sessions",
    "settings",
    "settingsController",
    "sharedTexture",
    "shell",
    "shellEnv",
    "sidechat",
    "skills",
    "speechController",
    "speechToText",
    "spillStore",
    "ssh",
    "storage",
    "storageDomain",
    "subagentModelSelection",
    "subagents",
    "subprocess",
    "systemPrompt",
    "terminalController",
    "terminals",
    "textToSpeech",
    "timer",
    "tokenMeter",
    "toolResultPruner",
    "tools",
    "translator",
    "typert",
    "typertGateway",
    "upstreamSkills",
    "userQuestions",
    "web",
    "webApp",
    "webServer",
    "webhookRuntime",
    "workingDirectory",
    "workspaceChanges",
    "workspaceController",
    "workspaceFiles",
    "workspaceRegistry",
    "worktreeUi",
    "worktrees"
  ],
  "runtimeServices": [
    "accountSignIn",
    "accountUi",
    "actionCards",
    "agentLoop",
    "agentPresets",
    "agentTeams",
    "agents",
    "appCast",
    "appCastOverlays",
    "appExit",
    "appReady",
    "approval",
    "attachments",
    "authorization",
    "auxiliaryModel",
    "browserUse",
    "chatFileMentions",
    "claudeCodeMods",
    "cliAccounts",
    "clientModules",
    "cmdlineArgs",
    "commandUi",
    "commands",
    "compaction",
    "computerUse",
    "config",
    "configForms",
    "connection",
    "connectorAccounts",
    "connectors",
    "contextMenus",
    "conversation",
    "cordisInspect",
    "cotTranslation",
    "credentials",
    "credentialsController",
    "cuaAccess",
    "cuaAnimationPreference",
    "cuaCompanionLauncher",
    "cuaEnabled",
    "cuaInputPreference",
    "cuaPreviewPreference",
    "cuaPrograms",
    "deepseekAccount",
    "deepseekAuth",
    "deepseekChatImport",
    "deepseekLlmApiExtensions",
    "desktopFiles",
    "desktopFrameReceiver",
    "deviceHub",
    "deviceInfo",
    "deviceRecognition",
    "directoryPicker",
    "directoryPickerController",
    "documentPreviews",
    "dshHomePath",
    "dshPath",
    "dynamicCordisRunner",
    "execHostOption",
    "execHostPolicy",
    "execHosts",
    "feedbackUi",
    "fileActions",
    "fileDrag",
    "fileReferences",
    "fileUpload",
    "fileUploads",
    "forge",
    "forgeChanges",
    "forgePanel",
    "forgeSession",
    "frameForwarding",
    "fs",
    "goals",
    "hmr",
    "http",
    "im",
    "imConnector",
    "imConnectorController",
    "inputTriggers",
    "inspector",
    "jobController",
    "jobs",
    "layout",
    "liveshareShares",
    "llm",
    "loader",
    "locale",
    "lsp",
    "mcpAccounts",
    "mcpClientHost",
    "mcpManager",
    "mcpResources",
    "messageFeedback",
    "modelController",
    "modelDirectories",
    "modules",
    "officeKit",
    "officePreview",
    "otel",
    "permissionPresets",
    "planMode",
    "pluginChanges",
    "pluginEvents",
    "pluginInventory",
    "pluginManager",
    "pluginMarket",
    "pluginNavigation",
    "pluginPackages",
    "pluginRecommendations",
    "pluginRegistryProbe",
    "pluginSections",
    "productAnalytics",
    "productTelemetry",
    "profileContext",
    "ptcRuntime",
    "readAloud",
    "remote",
    "remoteAccess",
    "remoteConfig",
    "remoteConnection",
    "resources",
    "sandbox",
    "sandboxPolicy",
    "satori",
    "schedule",
    "scriptRealms",
    "sdkSessionActivation",
    "sessionAutoResume",
    "sessionController",
    "sessionData",
    "sessionFeedback",
    "sessionLogDeepSeek",
    "sessionLogDownload",
    "sessionPanelActivities",
    "sessionPersistence",
    "sessionProjectionCache",
    "sessionProjections",
    "sessionQuery",
    "sessionReferenceResolver",
    "sessionSkillCatalog",
    "sessionStatus",
    "sessionTelemetry",
    "sessionTitle",
    "sessionToolResults",
    "sessions",
    "settingsController",
    "settingsSchema",
    "sharedTexture",
    "shell",
    "shellEnv",
    "shortcuts",
    "sidebarRight",
    "sidebarRightTabs",
    "sidechat",
    "skills",
    "slots",
    "speechController",
    "speechToText",
    "spillStore",
    "ssh",
    "storage",
    "storageDomain",
    "subagentModelSelection",
    "subagents",
    "subprocess",
    "systemPrompt",
    "terminalController",
    "terminals",
    "textToSpeech",
    "theme",
    "timeline",
    "timer",
    "tokenMeter",
    "toolResultPruner",
    "tools",
    "translator",
    "typert",
    "typertGateway",
    "uiConversation",
    "uiRenderer",
    "uiResponsive",
    "uiSession",
    "uiWorkspace",
    "upstreamSkills",
    "userQuestionPanels",
    "userQuestions",
    "web",
    "webApp",
    "webServer",
    "webTerminals",
    "webhookRuntime",
    "workingDirectory",
    "workspaceChanges",
    "workspaceController",
    "workspaceFiles",
    "workspaceRegistry",
    "workspaces",
    "worktreeUi",
    "worktrees"
  ],
  "catalogOnlyServices": [
    "agentDefaultModel",
    "configEditor",
    "connection:authentication",
    "headlessStartup",
    "piAiProviders",
    "settings"
  ],
  "runtimeOnlyServices": [
    "accountSignIn",
    "accountUi",
    "appCast",
    "appExit",
    "appReady",
    "chatFileMentions",
    "cmdlineArgs",
    "commandUi",
    "configForms",
    "contextMenus",
    "conversation",
    "cordisInspect",
    "cuaAnimationPreference",
    "cuaEnabled",
    "cuaInputPreference",
    "cuaPreviewPreference",
    "desktopFrameReceiver",
    "deviceInfo",
    "deviceRecognition",
    "documentPreviews",
    "dshHomePath",
    "dshPath",
    "dynamicCordisRunner",
    "feedbackUi",
    "fileActions",
    "fileDrag",
    "fileUpload",
    "forgeChanges",
    "frameForwarding",
    "http",
    "inputTriggers",
    "layout",
    "loader",
    "locale",
    "modelDirectories",
    "modules",
    "officePreview",
    "pluginChanges",
    "pluginEvents",
    "pluginInventory",
    "pluginNavigation",
    "pluginPackages",
    "pluginSections",
    "remote",
    "resources",
    "satori",
    "scriptRealms",
    "sdkSessionActivation",
    "sessionLogDownload",
    "sessionPanelActivities",
    "sessionToolResults",
    "settingsSchema",
    "shortcuts",
    "sidebarRight",
    "sidebarRightTabs",
    "slots",
    "theme",
    "timeline",
    "uiConversation",
    "uiRenderer",
    "uiResponsive",
    "uiSession",
    "uiWorkspace",
    "userQuestionPanels",
    "webTerminals",
    "workspaces"
  ],
  "recordedProviders": {
    "accountSignIn": [
      "dsh-client-ui-settings-account"
    ],
    "accountUi": [
      "dsh-client-ui-settings-account"
    ],
    "appCast": [
      "dsh-app-cast"
    ],
    "appExit": [
      "dsh-cmdline"
    ],
    "appReady": [
      "dsh-cmdline"
    ],
    "chatFileMentions": [
      "dsh-client-ui-deliverables"
    ],
    "cmdlineArgs": [
      "dsh-cmdline"
    ],
    "commandUi": [
      "dsh-client-ui-commands"
    ],
    "configForms": [
      "dsh-client-ui-settings"
    ],
    "contextMenus": [
      "dsh-client-ui-context-menu"
    ],
    "conversation": [
      "dsh-client-ui-conversation"
    ],
    "cordisInspect": [
      "dsh-cordis-client-runner",
      "dsh-cordis-host-runner"
    ],
    "cuaAnimationPreference": [
      "dsh-cua"
    ],
    "cuaEnabled": [
      "dsh-cua"
    ],
    "cuaInputPreference": [
      "dsh-cua"
    ],
    "cuaPreviewPreference": [
      "dsh-cua"
    ],
    "desktopFrameReceiver": [
      "dsh-desktop-host"
    ],
    "deviceInfo": [
      "dsh-client-ui-device-info"
    ],
    "deviceRecognition": [
      "dsh-device-hub"
    ],
    "documentPreviews": [
      "dsh-client-ui-sidebar-documentpreview"
    ],
    "dshHomePath": [
      "dsh-app-boot"
    ],
    "dshPath": [
      "dsh-app-boot"
    ],
    "dynamicCordisRunner": [
      "dsh-cordis-client-runner",
      "dsh-cordis-host-runner"
    ],
    "feedbackUi": [
      "dsh-client-ui-message-feedback"
    ],
    "fileActions": [
      "dsh-client-ui-file-actions"
    ],
    "fileDrag": [
      "dsh-client-ui-file-drag"
    ],
    "fileUpload": [
      "dsh-client-file-upload",
      "dsh-client-test-runtime"
    ],
    "forgeChanges": [
      "dsh-experimental-client-ui-forge"
    ],
    "frameForwarding": [
      "dsh-frame-forwarding"
    ],
    "http": [
      "cordis-plugin-http"
    ],
    "inputTriggers": [
      "dsh-client-ui-input-trigger"
    ],
    "layout": [
      "dsh-client-ui-layout"
    ],
    "loader": [
      "cordis-plugin-loader"
    ],
    "locale": [
      "dsh-client-locale"
    ],
    "modelDirectories": [
      "dsh-client-ui-model-selection"
    ],
    "modules": [
      "dsh-client-modules"
    ],
    "officePreview": [
      "dsh-client-ui-office-frame-forwarding"
    ],
    "pluginChanges": [
      "dsh-client-ui-plugin-manager"
    ],
    "pluginEvents": [
      "dsh-client-hmr"
    ],
    "pluginInventory": [
      "dsh-host-plugin-inventory"
    ],
    "pluginNavigation": [
      "dsh-client-ui-plugin-manager"
    ],
    "pluginPackages": [
      "dsh-app-boot"
    ],
    "pluginSections": [
      "dsh-client-ui-plugin-manager"
    ],
    "remote": [
      "dsh-api-gateway",
      "dsh-client-test-runtime"
    ],
    "resources": [
      "dsh-client-resources"
    ],
    "satori": [
      "cordis-plugin-im-core"
    ],
    "scriptRealms": [
      "dsh-client-script-realm"
    ],
    "sdkSessionActivation": [
      "dsh-sdk-jsonrpc-server"
    ],
    "sessionLogDownload": [
      "dsh-session-log-export"
    ],
    "sessionPanelActivities": [
      "dsh-client-ui-session-panel"
    ],
    "sessionToolResults": [
      "dsh-client-ui-trajectory"
    ],
    "settingsSchema": [
      "dsh-client-ui-settings"
    ],
    "shortcuts": [
      "dsh-client-shortcuts"
    ],
    "sidebarRight": [
      "dsh-client-ui-sidebar-right"
    ],
    "sidebarRightTabs": [
      "dsh-client-ui-sidebar-right"
    ],
    "slots": [
      "dsh-client-ui-renderer"
    ],
    "theme": [
      "dsh-client-ui-theme"
    ],
    "timeline": [
      "dsh-timeline"
    ],
    "uiConversation": [
      "dsh-client-ui-conversation"
    ],
    "uiRenderer": [
      "dsh-client-ui-renderer"
    ],
    "uiResponsive": [
      "dsh-client-test-runtime",
      "dsh-client-ui-responsive"
    ],
    "uiSession": [
      "dsh-client-ui-session"
    ],
    "uiWorkspace": [
      "dsh-client-ui-workspace"
    ],
    "userQuestionPanels": [
      "dsh-client-ui-user-questions"
    ],
    "webTerminals": [
      "dsh-api-terminal-controller"
    ],
    "workspaces": [
      "dsh-api-workspace-controller",
      "dsh-client-test-runtime"
    ]
  },
  "runtimeServiceProviders": {
    "loader": [
      "cordis-plugin-loader"
    ],
    "timer": [
      "cordis-plugin-timer"
    ],
    "agents": [
      "dsh-agent"
    ],
    "agentLoop": [
      "dsh-agent-loop"
    ],
    "workingDirectory": [
      "dsh-agent-loop-testkit",
      "dsh-working-directory"
    ],
    "agentTeams": [
      "dsh-agent-team"
    ],
    "pluginPackages": [
      "dsh-app-boot"
    ],
    "dshHomePath": [
      "dsh-app-boot"
    ],
    "dshPath": [
      "dsh-app-boot"
    ],
    "connectors": [
      "dsh-client-ui-connectors"
    ],
    "execHostOption": [
      "dsh-client-ui-exec-host"
    ],
    "cmdlineArgs": [
      "dsh-cmdline"
    ],
    "appExit": [
      "dsh-cmdline"
    ],
    "appReady": [
      "dsh-cmdline"
    ],
    "toolResultPruner": [
      "dsh-compaction-tool-result-pruner"
    ],
    "dynamicCordisRunner": [
      "dsh-cordis-client-runner",
      "dsh-cordis-host-runner"
    ],
    "cordisInspect": [
      "dsh-cordis-client-runner",
      "dsh-cordis-host-runner"
    ],
    "deepseekAuth": [
      "dsh-deepseek-auth"
    ],
    "deepseekLlmApiExtensions": [
      "dsh-deepseek-llm-api-extensions"
    ],
    "liveshareShares": [
      "dsh-experimental-liveshare"
    ],
    "goals": [
      "dsh-goal"
    ],
    "hmr": [
      "cordis-plugin-hmr",
      "dsh-hmr"
    ],
    "webServer": [
      "dsh-host-webserver"
    ],
    "llm": [
      "dsh-llm",
      "dsh-repeat-tool-reminder",
      "dsh-tmux-context"
    ],
    "mcpClientHost": [
      "dsh-mcp-client"
    ],
    "mcpResources": [
      "dsh-mcp-resources"
    ],
    "planMode": [
      "dsh-plan-mode"
    ],
    "pluginManager": [
      "dsh-plugin-manager"
    ],
    "sandboxPolicy": [
      "dsh-sandbox-policy"
    ],
    "schedule": [
      "dsh-schedule"
    ],
    "sessionAutoResume": [
      "dsh-session-auto-resume"
    ],
    "sessionLogDeepSeek": [
      "dsh-session-log-deepseek"
    ],
    "sessionProjections": [
      "dsh-session-projection"
    ],
    "sessionQuery": [
      "dsh-session-query"
    ],
    "sessionReferenceResolver": [
      "dsh-session-reference"
    ],
    "sessions": [
      "dsh-api-session-controller",
      "dsh-client-test-runtime",
      "dsh-session-store"
    ],
    "shellEnv": [
      "dsh-shell-env"
    ],
    "skills": [
      "dsh-skill"
    ],
    "subagents": [
      "dsh-subagent"
    ],
    "systemPrompt": [
      "dsh-system-prompt"
    ],
    "terminals": [
      "dsh-terminal"
    ],
    "timeline": [
      "dsh-timeline"
    ],
    "tokenMeter": [
      "dsh-token-meter"
    ],
    "subagentModelSelection": [
      "dsh-tool-subagent"
    ],
    "tools": [
      "dsh-tools"
    ],
    "approval": [
      "dsh-user-approval"
    ],
    "webApp": [
      "dsh-web-app"
    ],
    "webhookRuntime": [
      "dsh-webhook"
    ],
    "http": [
      "cordis-plugin-http"
    ],
    "satori": [
      "cordis-plugin-im-core"
    ],
    "profileContext": [
      "dsh",
      "dsh-experimental-webworker-runtime"
    ],
    "actionCards": [
      "dsh-action-cards",
      "dsh-client-ui-action-cards"
    ],
    "agentPresets": [
      "dsh-agent-preset-registry"
    ],
    "remote": [
      "dsh-api-gateway",
      "dsh-client-test-runtime"
    ],
    "typertGateway": [
      "dsh-api-gateway"
    ],
    "jobController": [
      "dsh-api-job-controller"
    ],
    "jobs": [
      "dsh-api-job-controller",
      "dsh-jobs"
    ],
    "remoteAccess": [
      "dsh-api-remote-access",
      "dsh-client-test-runtime"
    ],
    "sessionSkillCatalog": [
      "dsh-api-session-controller"
    ],
    "sessionController": [
      "dsh-api-session-controller"
    ],
    "credentialsController": [
      "dsh-api-settings-controller"
    ],
    "modelController": [
      "dsh-api-settings-controller"
    ],
    "settingsController": [
      "dsh-api-settings-controller"
    ],
    "terminalController": [
      "dsh-api-terminal-controller"
    ],
    "webTerminals": [
      "dsh-api-terminal-controller"
    ],
    "directoryPickerController": [
      "dsh-api-workspace-controller"
    ],
    "workspaceController": [
      "dsh-api-workspace-controller"
    ],
    "workspaces": [
      "dsh-api-workspace-controller",
      "dsh-client-test-runtime"
    ],
    "desktopFiles": [
      "dsh-api-workspace-files"
    ],
    "workspaceFiles": [
      "dsh-api-workspace-files"
    ],
    "appCast": [
      "dsh-app-cast"
    ],
    "appCastOverlays": [
      "dsh-app-cast"
    ],
    "attachments": [
      "dsh-attachment"
    ],
    "authorization": [
      "dsh-authorization"
    ],
    "auxiliaryModel": [
      "dsh-auxiliary-model"
    ],
    "browserUse": [
      "dsh-browser-use"
    ],
    "cliAccounts": [
      "dsh-cli-account"
    ],
    "connection": [
      "dsh-client-connection"
    ],
    "fileUploads": [
      "dsh-client-file-upload"
    ],
    "fileUpload": [
      "dsh-client-file-upload",
      "dsh-client-test-runtime"
    ],
    "pluginEvents": [
      "dsh-client-hmr"
    ],
    "locale": [
      "dsh-client-locale"
    ],
    "clientModules": [
      "dsh-client-modules"
    ],
    "modules": [
      "dsh-client-modules"
    ],
    "config": [
      "dsh-client-modules"
    ],
    "productAnalytics": [
      "dsh-client-product-analytics"
    ],
    "remoteConnection": [
      "dsh-client-remote-connection"
    ],
    "resources": [
      "dsh-client-resources"
    ],
    "scriptRealms": [
      "dsh-client-script-realm"
    ],
    "shortcuts": [
      "dsh-client-shortcuts"
    ],
    "uiResponsive": [
      "dsh-client-test-runtime",
      "dsh-client-ui-responsive"
    ],
    "commandUi": [
      "dsh-client-ui-commands"
    ],
    "connectorAccounts": [
      "dsh-client-ui-connector-account"
    ],
    "contextMenus": [
      "dsh-client-ui-context-menu"
    ],
    "uiConversation": [
      "dsh-client-ui-conversation"
    ],
    "conversation": [
      "dsh-client-ui-conversation"
    ],
    "chatFileMentions": [
      "dsh-client-ui-deliverables"
    ],
    "deviceInfo": [
      "dsh-client-ui-device-info"
    ],
    "fileActions": [
      "dsh-client-ui-file-actions"
    ],
    "fileDrag": [
      "dsh-client-ui-file-drag"
    ],
    "imConnectorController": [
      "dsh-client-ui-im-connector"
    ],
    "inputTriggers": [
      "dsh-client-ui-input-trigger"
    ],
    "layout": [
      "dsh-client-ui-layout"
    ],
    "feedbackUi": [
      "dsh-client-ui-message-feedback"
    ],
    "modelDirectories": [
      "dsh-client-ui-model-selection"
    ],
    "officePreview": [
      "dsh-client-ui-office-frame-forwarding"
    ],
    "pluginRegistryProbe": [
      "dsh-client-ui-plugin-manager"
    ],
    "pluginChanges": [
      "dsh-client-ui-plugin-manager"
    ],
    "pluginSections": [
      "dsh-client-ui-plugin-manager"
    ],
    "pluginNavigation": [
      "dsh-client-ui-plugin-manager"
    ],
    "uiRenderer": [
      "dsh-client-ui-renderer"
    ],
    "slots": [
      "dsh-client-ui-renderer"
    ],
    "uiSession": [
      "dsh-client-ui-session"
    ],
    "sessionPanelActivities": [
      "dsh-client-ui-session-panel"
    ],
    "sessionStatus": [
      "dsh-client-ui-session-status"
    ],
    "configForms": [
      "dsh-client-ui-settings"
    ],
    "settingsSchema": [
      "dsh-client-ui-settings"
    ],
    "accountUi": [
      "dsh-client-ui-settings-account"
    ],
    "accountSignIn": [
      "dsh-client-ui-settings-account"
    ],
    "documentPreviews": [
      "dsh-client-ui-sidebar-documentpreview"
    ],
    "sidebarRightTabs": [
      "dsh-client-ui-sidebar-right"
    ],
    "sidebarRight": [
      "dsh-client-ui-sidebar-right"
    ],
    "sidechat": [
      "dsh-client-ui-sidechat"
    ],
    "theme": [
      "dsh-client-ui-theme"
    ],
    "sessionToolResults": [
      "dsh-client-ui-trajectory"
    ],
    "userQuestionPanels": [
      "dsh-client-ui-user-questions"
    ],
    "uiWorkspace": [
      "dsh-client-ui-workspace"
    ],
    "worktreeUi": [
      "dsh-client-ui-worktree"
    ],
    "sessionFeedback": [
      "dsh-command-feedback"
    ],
    "commands": [
      "dsh-commands"
    ],
    "compaction": [
      "dsh-compaction"
    ],
    "computerUse": [
      "dsh-computer-use"
    ],
    "credentials": [
      "dsh-credentials"
    ],
    "cuaAccess": [
      "dsh-cua"
    ],
    "cuaPrograms": [
      "dsh-cua"
    ],
    "cuaEnabled": [
      "dsh-cua"
    ],
    "cuaInputPreference": [
      "dsh-cua"
    ],
    "cuaPreviewPreference": [
      "dsh-cua"
    ],
    "cuaAnimationPreference": [
      "dsh-cua"
    ],
    "cuaCompanionLauncher": [
      "dsh-cua-macos"
    ],
    "deepseekAccount": [
      "dsh-deepseek-account"
    ],
    "deepseekChatImport": [
      "dsh-deepseek-chat-import"
    ],
    "desktopFrameReceiver": [
      "dsh-desktop-host"
    ],
    "deviceHub": [
      "dsh-device-hub"
    ],
    "deviceRecognition": [
      "dsh-device-hub"
    ],
    "execHosts": [
      "dsh-exec-host"
    ],
    "execHostPolicy": [
      "dsh-exec-host-policy"
    ],
    "speechController": [
      "dsh-experimental-api-speech-to-text"
    ],
    "claudeCodeMods": [
      "dsh-experimental-claude-code-mods"
    ],
    "cotTranslation": [
      "dsh-experimental-client-ui-cot-translation"
    ],
    "forgePanel": [
      "dsh-experimental-client-ui-forge"
    ],
    "forgeChanges": [
      "dsh-experimental-client-ui-forge"
    ],
    "forge": [
      "dsh-experimental-forge"
    ],
    "forgeSession": [
      "dsh-experimental-forge-session"
    ],
    "inspector": [
      "dsh-experimental-inspector"
    ],
    "speechToText": [
      "dsh-experimental-speech-to-text"
    ],
    "translator": [
      "dsh-experimental-translator"
    ],
    "worktrees": [
      "dsh-experimental-worktree"
    ],
    "fileReferences": [
      "dsh-file-reference"
    ],
    "frameForwarding": [
      "dsh-frame-forwarding"
    ],
    "fs": [
      "dsh-fs"
    ],
    "directoryPicker": [
      "dsh-host-directory-picker"
    ],
    "pluginInventory": [
      "dsh-host-plugin-inventory"
    ],
    "productTelemetry": [
      "dsh-host-product-telemetry-otel"
    ],
    "im": [
      "dsh-im"
    ],
    "imConnector": [
      "dsh-im-connector"
    ],
    "lsp": [
      "dsh-lsp"
    ],
    "mcpAccounts": [
      "dsh-mcp-account"
    ],
    "mcpManager": [
      "dsh-mcp-manager"
    ],
    "messageFeedback": [
      "dsh-message-feedback"
    ],
    "officeKit": [
      "dsh-office-kit"
    ],
    "otel": [
      "dsh-otel"
    ],
    "permissionPresets": [
      "dsh-permission-presets"
    ],
    "pluginMarket": [
      "dsh-plugin-market"
    ],
    "pluginRecommendations": [
      "dsh-plugin-recommendations"
    ],
    "ptcRuntime": [
      "dsh-ptc-runtime"
    ],
    "readAloud": [
      "dsh-read-aloud"
    ],
    "remoteConfig": [
      "dsh-remote-config"
    ],
    "sandbox": [
      "dsh-sandbox"
    ],
    "sdkSessionActivation": [
      "dsh-sdk-jsonrpc-server"
    ],
    "sessionData": [
      "dsh-session-data"
    ],
    "sessionLogDownload": [
      "dsh-session-log-export"
    ],
    "sessionPersistence": [
      "dsh-session-persistence"
    ],
    "sessionProjectionCache": [
      "dsh-session-projection-cache"
    ],
    "sessionTelemetry": [
      "dsh-session-telemetry"
    ],
    "sessionTitle": [
      "dsh-session-title"
    ],
    "sharedTexture": [
      "dsh-shared-texture"
    ],
    "shell": [
      "dsh-shell"
    ],
    "spillStore": [
      "dsh-spill"
    ],
    "ssh": [
      "dsh-ssh"
    ],
    "storage": [
      "dsh-storage"
    ],
    "storageDomain": [
      "dsh-storage-domain"
    ],
    "subprocess": [
      "dsh-subprocess"
    ],
    "textToSpeech": [
      "dsh-text-to-speech"
    ],
    "typert": [
      "dsh-typert-registry"
    ],
    "upstreamSkills": [
      "dsh-upstream-skills"
    ],
    "userQuestions": [
      "dsh-user-questions"
    ],
    "web": [
      "dsh-web"
    ],
    "workspaceRegistry": [
      "dsh-workspace"
    ],
    "workspaceChanges": [
      "dsh-workspace-changes"
    ]
  },
  "inheritedCtx": [
    "accessor",
    "bail",
    "deps",
    "effect",
    "emit",
    "events",
    "extend",
    "fiber",
    "filter",
    "get",
    "inject",
    "intercept",
    "isolate",
    "loader",
    "logger",
    "mixin",
    "name",
    "on",
    "once",
    "parallel",
    "plugin",
    "provide",
    "reflect",
    "registry",
    "select",
    "serial",
    "set",
    "timer",
    "waterfall"
  ],
  "events": [
    {
      "name": "agent-preset/selected",
      "mode": "emit"
    },
    {
      "name": "agent/assistant-stream",
      "mode": "emit"
    },
    {
      "name": "agent/created",
      "mode": "serial"
    },
    {
      "name": "agent/disposed",
      "mode": "emit"
    },
    {
      "name": "agent/error",
      "mode": "emit"
    },
    {
      "name": "agent/inbox/claimed",
      "mode": "emit"
    },
    {
      "name": "agent/inbox/discarded",
      "mode": "emit"
    },
    {
      "name": "agent/inbox/inserted",
      "mode": "emit"
    },
    {
      "name": "agent/paused",
      "mode": "emit"
    },
    {
      "name": "agent/pre-step",
      "mode": "waterfall"
    },
    {
      "name": "agent/request-finish",
      "mode": "waterfall"
    },
    {
      "name": "agent/resumed",
      "mode": "emit"
    },
    {
      "name": "agent/status",
      "mode": "emit"
    },
    {
      "name": "agent/turn-stopping",
      "mode": "serial"
    },
    {
      "name": "api-session/activity",
      "mode": "emit"
    },
    {
      "name": "api-session/added",
      "mode": "emit"
    },
    {
      "name": "api-session/error",
      "mode": "emit"
    },
    {
      "name": "api-session/removed",
      "mode": "emit"
    },
    {
      "name": "api-session/status",
      "mode": "emit"
    },
    {
      "name": "app-boot/config-reload",
      "mode": "emit"
    },
    {
      "name": "approval/request",
      "mode": "waterfall"
    },
    {
      "name": "authorization/settled",
      "mode": "emit"
    },
    {
      "name": "auxiliary-model/changed",
      "mode": "emit"
    },
    {
      "name": "commands/change",
      "mode": "emit"
    },
    {
      "name": "compaction/summary-error",
      "mode": "waterfall"
    },
    {
      "name": "connection/request",
      "mode": "waterfall"
    },
    {
      "name": "cordis/dynamic-package",
      "mode": "emit"
    },
    {
      "name": "cordis/dynamic-retract",
      "mode": "emit"
    },
    {
      "name": "cordis/inspect-query",
      "mode": "emit"
    },
    {
      "name": "cordis/inspect-query-resolved",
      "mode": "emit"
    },
    {
      "name": "cordis/request-run",
      "mode": "emit"
    },
    {
      "name": "cordis/request-run-resolved",
      "mode": "emit"
    },
    {
      "name": "credentials/record-updated",
      "mode": "emit"
    },
    {
      "name": "credentials/reference-updated",
      "mode": "emit"
    },
    {
      "name": "cua/operation-prepare",
      "mode": "parallel"
    },
    {
      "name": "cua/operation-submit",
      "mode": "emit"
    },
    {
      "name": "deepseek-account/model-sign-in-required",
      "mode": "emit"
    },
    {
      "name": "deepseek-account/session-expired",
      "mode": "emit"
    },
    {
      "name": "deepseek-account/signed-out",
      "mode": "emit"
    },
    {
      "name": "domain/changed",
      "mode": "emit"
    },
    {
      "name": "exec-hosts/change",
      "mode": "emit"
    },
    {
      "name": "forge/providers-changed",
      "mode": "parallel"
    },
    {
      "name": "forge/review-changed",
      "mode": "parallel"
    },
    {
      "name": "fs/delete-intent",
      "mode": "waterfall"
    },
    {
      "name": "fs/edit-intent",
      "mode": "waterfall"
    },
    {
      "name": "fs/observed",
      "mode": "emit"
    },
    {
      "name": "fs/write-intent",
      "mode": "waterfall"
    },
    {
      "name": "goal/activation-changed",
      "mode": "emit"
    },
    {
      "name": "goal/changed",
      "mode": "emit"
    },
    {
      "name": "hmr/change",
      "mode": "emit"
    },
    {
      "name": "hmr/reload",
      "mode": "emit"
    },
    {
      "name": "im/activity",
      "mode": "emit"
    },
    {
      "name": "im/button",
      "mode": "emit"
    },
    {
      "name": "im/check",
      "mode": "emit"
    },
    {
      "name": "im/message",
      "mode": "waterfall"
    },
    {
      "name": "im/publish",
      "mode": "waterfall"
    },
    {
      "name": "im/reaction",
      "mode": "emit"
    },
    {
      "name": "im/resolve-chat",
      "mode": "waterfall"
    },
    {
      "name": "im/select",
      "mode": "emit"
    },
    {
      "name": "im/send-markdown",
      "mode": "waterfall"
    },
    {
      "name": "im/session/created",
      "mode": "emit"
    },
    {
      "name": "im/session/reset",
      "mode": "emit"
    },
    {
      "name": "im/stored",
      "mode": "emit"
    },
    {
      "name": "llm-pi-ai/request-headers",
      "mode": "waterfall"
    },
    {
      "name": "llm/adapters-updated",
      "mode": "emit"
    },
    {
      "name": "llm/models-updated",
      "mode": "emit"
    },
    {
      "name": "llm/stream",
      "mode": "waterfall"
    },
    {
      "name": "mcp-manager/status",
      "mode": "parallel"
    },
    {
      "name": "permission-presets/catalog-changed",
      "mode": "emit"
    },
    {
      "name": "plugin-manager/changed",
      "mode": "emit"
    },
    {
      "name": "plugin-manager/install-log",
      "mode": "emit"
    },
    {
      "name": "plugin-manager/install-state",
      "mode": "emit"
    },
    {
      "name": "plugin-manager/operation",
      "mode": "parallel"
    },
    {
      "name": "plugin-manager/update-state",
      "mode": "emit"
    },
    {
      "name": "plugin-market/changed",
      "mode": "emit"
    },
    {
      "name": "ptc-runtime/state-lost",
      "mode": "emit"
    },
    {
      "name": "schedule/changed",
      "mode": "emit"
    },
    {
      "name": "schedule/resolve-agent",
      "mode": "waterfall"
    },
    {
      "name": "session-telemetry/record",
      "mode": "waterfall"
    },
    {
      "name": "session/created",
      "mode": "emit"
    },
    {
      "name": "session/disposed",
      "mode": "emit"
    },
    {
      "name": "session/event",
      "mode": "emit"
    },
    {
      "name": "session/flush",
      "mode": "parallel"
    },
    {
      "name": "settings/document-updated",
      "mode": "emit"
    },
    {
      "name": "skills/change",
      "mode": "emit"
    },
    {
      "name": "subagent/end",
      "mode": "emit"
    },
    {
      "name": "subagent/provider-added",
      "mode": "emit"
    },
    {
      "name": "subagent/provider-removed",
      "mode": "emit"
    },
    {
      "name": "subagent/start",
      "mode": "emit"
    },
    {
      "name": "system-prompt/assemble",
      "mode": "waterfall"
    },
    {
      "name": "system-prompt/change",
      "mode": "emit"
    },
    {
      "name": "timeline/installation",
      "mode": "emit"
    },
    {
      "name": "timeline/priority",
      "mode": "emit"
    },
    {
      "name": "tools/change",
      "mode": "emit"
    },
    {
      "name": "tools/execute",
      "mode": "waterfall"
    },
    {
      "name": "tools/post-execute",
      "mode": "waterfall"
    },
    {
      "name": "tools/pre-execute",
      "mode": "waterfall"
    },
    {
      "name": "tools/ptc-dispatch-log",
      "mode": "waterfall"
    },
    {
      "name": "tools/result",
      "mode": "emit"
    },
    {
      "name": "user-questions/request",
      "mode": "waterfall"
    },
    {
      "name": "web/providers-changed",
      "mode": "emit"
    },
    {
      "name": "webserver/authorize",
      "mode": "bail"
    },
    {
      "name": "webserver/entry-url",
      "mode": "emit"
    },
    {
      "name": "webserver/index-inject",
      "mode": "emit"
    },
    {
      "name": "webserver/request",
      "mode": "waterfall"
    },
    {
      "name": "webserver/upgrade",
      "mode": "waterfall"
    },
    {
      "name": "working-directory/access",
      "mode": "waterfall"
    },
    {
      "name": "workspace/session-activity",
      "mode": "waterfall"
    },
    {
      "name": "workspace/session-archived",
      "mode": "parallel"
    },
    {
      "name": "workspace/session-stop",
      "mode": "parallel"
    },
    {
      "name": "workspace/session-unarchiving",
      "mode": "parallel"
    },
    {
      "name": "worktree/cleanup",
      "mode": "emit"
    },
    {
      "name": "worktree/session-changed",
      "mode": "emit"
    }
  ],
  "waterfallEvents": [
    "agent/pre-step",
    "agent/request-finish",
    "approval/request",
    "compaction/summary-error",
    "connection/request",
    "fs/delete-intent",
    "fs/edit-intent",
    "fs/write-intent",
    "im/message",
    "im/publish",
    "im/resolve-chat",
    "im/send-markdown",
    "llm-pi-ai/request-headers",
    "llm/stream",
    "schedule/resolve-agent",
    "session-telemetry/record",
    "system-prompt/assemble",
    "tools/execute",
    "tools/post-execute",
    "tools/pre-execute",
    "tools/ptc-dispatch-log",
    "user-questions/request",
    "webserver/request",
    "webserver/upgrade",
    "working-directory/access",
    "workspace/session-activity"
  ],
  "frameworkWaterfallEvents": [
    "loader/patch-context"
  ],
  "builtinPatchRowIds": [
    "tool-plugin-manager",
    "plugin-manager",
    "timer",
    "hmr",
    "llm",
    "deepseek-llm-api-extensions",
    "session",
    "session-log-deepseek",
    "typert",
    "typert-loader",
    "typert-gateway",
    "remote-access",
    "session-title",
    "auxiliary-model",
    "auxiliary-model-session-title",
    "auxiliary-model-timeline-report",
    "auxiliary-model-translation",
    "auxiliary-model-auto-review",
    "session-title-llm",
    "user-questions",
    "agent",
    "plugin-package-inventory-deepseek",
    "agent-default-model",
    "jobs",
    "llm-retry",
    "config-editor",
    "settings",
    "authorization",
    "deepseek-account",
    "deepseek-auth",
    "credentials",
    "llm-pi-ai",
    "session-persistence-jsonl",
    "session-data-persisted",
    "attachment-local",
    "session-query-sqlite",
    "working-directory",
    "working-directory-context",
    "session-projection",
    "agent-preset-registry",
    "storage",
    "storage-json",
    "storage-domain",
    "session-projection-cache",
    "otel",
    "session-telemetry-otel",
    "subprocess",
    "cli-account",
    "sandbox",
    "sandbox-policy",
    "session-environment",
    "bash-sandbox",
    "pwsh-sandbox",
    "approval",
    "permission",
    "shell-env",
    "tool-bash",
    "tool-pwsh",
    "tool-jobs",
    "fs-observation-policy",
    "tool-fs",
    "tool-fs-search",
    "agent-instructions",
    "skill",
    "skill-filesystem",
    "tool-skill",
    "upstream-skills",
    "commands",
    "command-feedback",
    "goal",
    "goal-round-driver",
    "command-goal",
    "plan-mode",
    "token-meter",
    "compaction-basic",
    "command-compact",
    "subagent",
    "agent-team",
    "tool-agent-team",
    "subagent-spawn-in-process",
    "subagent-fork-in-process",
    "tool-subagent-control",
    "tool-subagent",
    "tool-subagent-fork",
    "ptc-runtime",
    "timeout-policy",
    "spill-local",
    "spill-policy",
    "session-checkpoint-policy",
    "tool-result-pruner",
    "image-offload",
    "tool-todo",
    "tool-goal",
    "repeat-tool-reminder",
    "web",
    "web-search-deepseek",
    "web-deepseek-api",
    "web-fetch-http",
    "tool-web",
    "mcp-resources",
    "tools",
    "tool-registry-native",
    "tool-registry-ptc",
    "system-prompt",
    "agent-loop",
    "fs-sandbox",
    "llm-deepseek",
    "llm-deepseek-account"
  ],
  "evaluatedPeerNames": [
    "@agentclientprotocol/sdk",
    "@deepseek-ai/cordis",
    "@deepseek-ai/cordis-plugin-include",
    "@deepseek-ai/cordis-plugin-loader",
    "@deepseek-ai/cordis-plugin-timer",
    "@deepseek-ai/dsh-acp",
    "@deepseek-ai/dsh-acp-app",
    "@deepseek-ai/dsh-agent",
    "@deepseek-ai/dsh-agent-instructions",
    "@deepseek-ai/dsh-agent-loop",
    "@deepseek-ai/dsh-agent-loop-testkit",
    "@deepseek-ai/dsh-agent-preset",
    "@deepseek-ai/dsh-agent-team",
    "@deepseek-ai/dsh-app-boot",
    "@deepseek-ai/dsh-atomic-write",
    "@deepseek-ai/dsh-attachment-local",
    "@deepseek-ai/dsh-base",
    "@deepseek-ai/dsh-bash-local",
    "@deepseek-ai/dsh-brand",
    "@deepseek-ai/dsh-client-ui-agent-preset",
    "@deepseek-ai/dsh-client-ui-connectors",
    "@deepseek-ai/dsh-client-ui-cordis",
    "@deepseek-ai/dsh-client-ui-exec-host",
    "@deepseek-ai/dsh-cmdline",
    "@deepseek-ai/dsh-command-compact",
    "@deepseek-ai/dsh-command-goal",
    "@deepseek-ai/dsh-compaction-basic",
    "@deepseek-ai/dsh-compaction-tool-result-pruner",
    "@deepseek-ai/dsh-cordis-client-runner",
    "@deepseek-ai/dsh-credentials-local",
    "@deepseek-ai/dsh-cua-mcp",
    "@deepseek-ai/dsh-deepseek-auth",
    "@deepseek-ai/dsh-deepseek-llm-api-extensions",
    "@deepseek-ai/dsh-experimental-auto-review",
    "@deepseek-ai/dsh-experimental-badge-skill-bundle",
    "@deepseek-ai/dsh-experimental-cot-translation-bundle",
    "@deepseek-ai/dsh-experimental-forge-bundle",
    "@deepseek-ai/dsh-experimental-inspector-profile",
    "@deepseek-ai/dsh-experimental-liveshare",
    "@deepseek-ai/dsh-experimental-plugin-market-bundle",
    "@deepseek-ai/dsh-experimental-session-search",
    "@deepseek-ai/dsh-experimental-session-titles-bundle",
    "@deepseek-ai/dsh-experimental-terminal-bundle",
    "@deepseek-ai/dsh-experimental-tool-worktree",
    "@deepseek-ai/dsh-experimental-voice-input-bundle",
    "@deepseek-ai/dsh-fs-local",
    "@deepseek-ai/dsh-fs-observation-policy",
    "@deepseek-ai/dsh-fs-sandbox",
    "@deepseek-ai/dsh-goal",
    "@deepseek-ai/dsh-goal-round-driver",
    "@deepseek-ai/dsh-headless",
    "@deepseek-ai/dsh-hmr",
    "@deepseek-ai/dsh-home-paths",
    "@deepseek-ai/dsh-hooks-claude-code",
    "@deepseek-ai/dsh-hooks-codex",
    "@deepseek-ai/dsh-host-frontend-static",
    "@deepseek-ai/dsh-host-webserver",
    "@deepseek-ai/dsh-http-proxy",
    "@deepseek-ai/dsh-jobs-local",
    "@deepseek-ai/dsh-latest-reminder",
    "@deepseek-ai/dsh-launch-environment",
    "@deepseek-ai/dsh-llm",
    "@deepseek-ai/dsh-llm-deepseek",
    "@deepseek-ai/dsh-llm-deepseek-account",
    "@deepseek-ai/dsh-llm-deepseek-api-key",
    "@deepseek-ai/dsh-llm-mock-server",
    "@deepseek-ai/dsh-llm-pi-ai",
    "@deepseek-ai/dsh-llm-replay",
    "@deepseek-ai/dsh-loader-smoke",
    "@deepseek-ai/dsh-mcp-client",
    "@deepseek-ai/dsh-mcp-resources",
    "@deepseek-ai/dsh-office-frame-forwarding-bundle",
    "@deepseek-ai/dsh-official-bundles",
    "@deepseek-ai/dsh-persona",
    "@deepseek-ai/dsh-plan-mode",
    "@deepseek-ai/dsh-plugin-manager",
    "@deepseek-ai/dsh-plugin-package-inventory-deepseek",
    "@deepseek-ai/dsh-progress-updates",
    "@deepseek-ai/dsh-pwsh-local",
    "@deepseek-ai/dsh-pwsh-sandbox",
    "@deepseek-ai/dsh-read-aloud-bundle",
    "@deepseek-ai/dsh-sandbox-local",
    "@deepseek-ai/dsh-sandbox-policy",
    "@deepseek-ai/dsh-schedule",
    "@deepseek-ai/dsh-sdk-app",
    "@deepseek-ai/dsh-sdk-client",
    "@deepseek-ai/dsh-sdk-minimal",
    "@deepseek-ai/dsh-sdk-preset",
    "@deepseek-ai/dsh-session",
    "@deepseek-ai/dsh-session-auto-resume",
    "@deepseek-ai/dsh-session-checkpoint-policy",
    "@deepseek-ai/dsh-session-data-persisted",
    "@deepseek-ai/dsh-session-log-deepseek",
    "@deepseek-ai/dsh-session-persistence-jsonl",
    "@deepseek-ai/dsh-session-persistence-sqlite",
    "@deepseek-ai/dsh-session-projection",
    "@deepseek-ai/dsh-session-query",
    "@deepseek-ai/dsh-session-reference",
    "@deepseek-ai/dsh-session-store",
    "@deepseek-ai/dsh-settings",
    "@deepseek-ai/dsh-shell-env",
    "@deepseek-ai/dsh-skill",
    "@deepseek-ai/dsh-skill-badge",
    "@deepseek-ai/dsh-skill-filesystem",
    "@deepseek-ai/dsh-skill-office",
    "@deepseek-ai/dsh-subagent",
    "@deepseek-ai/dsh-subagent-fork-in-process",
    "@deepseek-ai/dsh-subagent-spawn-in-process",
    "@deepseek-ai/dsh-subprocess-local",
    "@deepseek-ai/dsh-system-prompt",
    "@deepseek-ai/dsh-terminal",
    "@deepseek-ai/dsh-terminal-bash",
    "@deepseek-ai/dsh-time-context",
    "@deepseek-ai/dsh-timeline",
    "@deepseek-ai/dsh-tmux-context",
    "@deepseek-ai/dsh-token-meter",
    "@deepseek-ai/dsh-tool-agent-team",
    "@deepseek-ai/dsh-tool-ask-user",
    "@deepseek-ai/dsh-tool-bash",
    "@deepseek-ai/dsh-tool-bash-persistent",
    "@deepseek-ai/dsh-tool-cordis",
    "@deepseek-ai/dsh-tool-fs",
    "@deepseek-ai/dsh-tool-fs-search",
    "@deepseek-ai/dsh-tool-goal",
    "@deepseek-ai/dsh-tool-jobs",
    "@deepseek-ai/dsh-tool-present",
    "@deepseek-ai/dsh-tool-pwsh",
    "@deepseek-ai/dsh-tool-pwsh-persistent",
    "@deepseek-ai/dsh-tool-schedule",
    "@deepseek-ai/dsh-tool-skill",
    "@deepseek-ai/dsh-tool-str-replace-editor",
    "@deepseek-ai/dsh-tool-subagent",
    "@deepseek-ai/dsh-tool-subagent-control",
    "@deepseek-ai/dsh-tool-testkit",
    "@deepseek-ai/dsh-tool-todo",
    "@deepseek-ai/dsh-tool-web",
    "@deepseek-ai/dsh-tool-workspace-dependencies",
    "@deepseek-ai/dsh-tools",
    "@deepseek-ai/dsh-user-approval",
    "@deepseek-ai/dsh-util-bwrap",
    "@deepseek-ai/dsh-web-app",
    "@deepseek-ai/dsh-webhook",
    "@deepseek-ai/dsh-webhook-github",
    "@deepseek-ai/schemastery",
    "@types/js-yaml",
    "@types/ws",
    "ajv",
    "commander",
    "execa",
    "js-yaml",
    "node-addon-require-builtin",
    "ws"
  ]
}
