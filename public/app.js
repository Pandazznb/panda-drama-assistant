const elements = {
  mainContent: document.querySelector("#main-content"),
  pageTitle: document.querySelector("#page-title"),
  openAddDialog: document.querySelector("#open-add-dialog"),
  addDialog: document.querySelector("#add-dialog"),
  addForm: document.querySelector("#add-form"),
  addSubmit: document.querySelector("#add-submit"),
  seriesSearchField: document.querySelector("#series-search-field"),
  shareInput: document.querySelector("#share-input"),
  shareInputClear: document.querySelector("#share-input-clear"),
  shareFeedback: document.querySelector("#share-feedback"),
  seriesSearchPanel: document.querySelector("#series-search-panel"),
  seriesSearchStatus: document.querySelector("#series-search-status"),
  seriesSearchList: document.querySelector("#series-search-list"),
  subscriptionList: document.querySelector("#subscription-list"),
  watchlistTitle: document.querySelector("#watchlist-title"),
  watchlistSummary: document.querySelector("#watchlist-summary"),
  watchlistSearch: document.querySelector("#watchlist-search"),
  watchlistSearchInput: document.querySelector("#watchlist-search-input"),
  watchlistSearchClear: document.querySelector("#watchlist-search-clear"),
  watchlistSearchPanel: document.querySelector("#watchlist-search-panel"),
  watchlistSearchStatus: document.querySelector("#watchlist-search-status"),
  watchlistSearchList: document.querySelector("#watchlist-search-list"),
  watchlistUpdateFilter: document.querySelector("#watchlist-update-filter"),
  watchlistUpdateFilterBadge: document.querySelector(
    "#watchlist-update-filter-badge",
  ),
  checkAll: document.querySelector("#check-all"),
  checkIndicator: document.querySelector("#check-indicator"),
  checkTaskProgress: document.querySelector("#check-task-progress"),
  openEvents: document.querySelector("#open-events"),
  eventCount: document.querySelector("#event-count"),
  eventList: document.querySelector("#event-list"),
  eventsDialog: document.querySelector("#events-dialog"),
  statSeries: document.querySelector("#stat-series"),
  statSeasons: document.querySelector("#stat-seasons"),
  statLastCheck: document.querySelector("#stat-last-check"),
  notificationState: document.querySelector("#notification-state"),
  openScreenshotImport: document.querySelector("#open-screenshot-import"),
  screenshotDialog: document.querySelector("#screenshot-import-dialog"),
  screenshotContent: document.querySelector("#screenshot-import-content"),
  screenshotFiles: document.querySelector("#screenshot-files"),
  screenshotPickerLabel: document.querySelector("#screenshot-picker-label"),
  screenshotPickerStatus: document.querySelector("#screenshot-picker-status"),
  screenshotSelection: document.querySelector("#screenshot-selection"),
  screenshotFileCount: document.querySelector("#screenshot-file-count"),
  screenshotFileList: document.querySelector("#screenshot-file-list"),
  screenshotFeedback: document.querySelector("#screenshot-feedback"),
  screenshotResults: document.querySelector("#screenshot-results"),
  screenshotResultsTitle: document.querySelector("#screenshot-results-title"),
  screenshotResultsSummary: document.querySelector(
    "#screenshot-results-summary",
  ),
  screenshotTaskProgress: document.querySelector(
    "#screenshot-task-progress",
  ),
  screenshotSelectionCount: document.querySelector(
    "#screenshot-selection-count",
  ),
  selectAllScreenshots: document.querySelector("#screenshot-select-all"),
  clearScreenshotSelection: document.querySelector(
    "#screenshot-clear-selection",
  ),
  screenshotResultList: document.querySelector("#screenshot-result-list"),
  screenshotImportOutcomes: document.querySelector(
    "#screenshot-import-outcomes",
  ),
  screenshotOutcomeTitle: document.querySelector("#screenshot-outcomes-title"),
  screenshotOutcomeList: document.querySelector("#screenshot-outcome-list"),
  analyzeScreenshots: document.querySelector("#analyze-screenshots"),
  importScreenshots: document.querySelector("#import-screenshots"),
  openAccountImport: document.querySelector("#open-account-import"),
  accountDialog: document.querySelector("#account-import-dialog"),
  accountContent: document.querySelector("#account-import-content"),
  accountLoginView: document.querySelector("#account-login-view"),
  accountQrImage: document.querySelector("#account-qr-image"),
  accountQrPlaceholder: document.querySelector("#account-qr-placeholder"),
  accountQrSpinner: document.querySelector(".account-qr-spinner"),
  accountQrPlaceholderText: document.querySelector(
    "#account-qr-placeholder-text",
  ),
  accountQrExpiry: document.querySelector("#account-qr-expiry"),
  accountLoginStatus: document.querySelector("#account-login-status"),
  accountLoginRetry: document.querySelector("#account-login-retry"),
  accountLoginTabs: [
    ...document.querySelectorAll("[data-account-login-method]"),
  ],
  accountLoginPanels: [
    ...document.querySelectorAll("[data-account-login-panel]"),
  ],
  accountSmsForm: document.querySelector("#account-sms-form"),
  accountSmsCountryCode: document.querySelector("#account-sms-country-code"),
  accountSmsMobile: document.querySelector("#account-sms-mobile"),
  accountSmsCode: document.querySelector("#account-sms-code"),
  accountSmsSendCode: document.querySelector("#account-sms-send-code"),
  accountSmsSubmit: document.querySelector("#account-sms-submit"),
  accountSmsUseQr: document.querySelector("#account-sms-use-qr"),
  accountSmsLoginStatus: document.querySelector("#account-sms-login-status"),
  accountProfileView: document.querySelector("#account-profile-view"),
  accountProfileName: document.querySelector("#account-profile-name"),
  accountSnapshotTime: document.querySelector("#account-snapshot-time"),
  accountFavoriteCount: document.querySelector("#account-favorite-count"),
  accountReservationCount: document.querySelector(
    "#account-reservation-count",
  ),
  accountSyncLastTime: document.querySelector("#account-sync-last-time"),
  accountSyncMessage: document.querySelector("#account-sync-message"),
  accountSyncState: document.querySelector("#account-sync-state"),
  accountSyncDetails: document.querySelector("#account-sync-details"),
  accountSyncTaskProgress: document.querySelector(
    "#account-sync-task-progress",
  ),
  accountRefresh: document.querySelector("#account-refresh"),
  accountLogout: document.querySelector("#account-logout"),
  accountFeedback: document.querySelector("#account-import-feedback"),
  openSettings: document.querySelector("#open-settings"),
  settingsDialog: document.querySelector("#settings-dialog"),
  settingsForm: document.querySelector("#settings-form"),
  settingsTabs: [
    ...document.querySelectorAll("[data-settings-tab]"),
  ],
  settingsPanels: [
    ...document.querySelectorAll("[data-settings-panel]"),
  ],
  saveSettingsLabel: document.querySelector(
    "[data-save-settings-label]",
  ),
  settingsAccountName: document.querySelector("#settings-account-name"),
  settingsAccountDescription: document.querySelector(
    "#settings-account-description",
  ),
  settingsAccountSnapshotTime: document.querySelector(
    "#settings-account-snapshot-time",
  ),
  settingsAccountSummary: document.querySelector(
    "#settings-account-summary",
  ),
  settingsAccountFavoriteCount: document.querySelector(
    "#settings-account-favorite-count",
  ),
  settingsAccountReservationCount: document.querySelector(
    "#settings-account-reservation-count",
  ),
  settingsAccountLastTime: document.querySelector(
    "#settings-account-last-time",
  ),
  settingsAccountLogin: document.querySelector("#settings-account-login"),
  settingsAccountSync: document.querySelector("#settings-account-sync"),
  settingsAccountSyncDetailsPanel: document.querySelector(
    "#settings-account-sync-details-panel",
  ),
  settingsAccountSyncDetails: document.querySelector(
    "#settings-account-sync-details",
  ),
  settingsAccountSyncTaskProgress: document.querySelector(
    "#settings-account-sync-task-progress",
  ),
  settingsAccountLogout: document.querySelector("#settings-account-logout"),
  settingsAccountStatus: document.querySelector("#settings-account-status"),
  settingsAccountStatusTitle: document.querySelector(
    "#settings-account-status-title",
  ),
  settingsAccountStatusSummary: document.querySelector(
    "#settings-account-status-summary",
  ),
  accountSyncCron: document.querySelector("#account-sync-cron"),
  notificationTemplates: [
    ...document.querySelectorAll("[data-notification-template]"),
  ],
  proxySettings: {
    root: document.querySelector("[data-proxy-settings]"),
    enabled: document.querySelector("#proxy-enabled"),
    config: document.querySelector("[data-proxy-config]"),
    status: document.querySelector("[data-proxy-status]"),
    url: document.querySelector("#proxy-url"),
    clear: document.querySelector("#clear-proxy"),
  },
  proxyChannelInputs: [
    ...document.querySelectorAll("[data-proxy-channel]"),
  ],
  notificationItems: document.querySelector("#settings-notification-items"),
  notificationOverview: document.querySelector(
    "#settings-notification-overview",
  ),
  notificationEditor: document.querySelector(
    "#settings-notification-editor",
  ),
  notificationEmpty: document.querySelector(
    "#settings-notification-empty",
  ),
  notificationType: document.querySelector("#settings-notification-type"),
  addNotification: document.querySelector("#settings-add-notification"),
  notificationTemplateCards: document.querySelector(
    "#settings-notification-template-cards",
  ),
  notificationTemplateEditors: document.querySelector(
    "#settings-notification-template-editors",
  ),
  notificationTemplateForms: document.querySelector(
    "#settings-notification-template-forms",
  ),
  notificationTemplateSource: document.querySelector(
    "#settings-notification-template-source",
  ),
  notificationTemplateEditorTitle: document.querySelector(
    "#settings-notification-template-editor-title",
  ),
  notificationChannels: {
    bark: {
      root: document.querySelector('[data-notification-channel="bark"]'),
      enabled: document.querySelector("#enabled-bark"),
      config: document.querySelector(
        '[data-notification-channel="bark"] [data-channel-config]',
      ),
      status: document.querySelector(
        '[data-notification-channel="bark"] [data-channel-status]',
      ),
      key: document.querySelector("#bark-key"),
      clear: document.querySelector("#clear-bark"),
    },
    ntfy: {
      root: document.querySelector('[data-notification-channel="ntfy"]'),
      enabled: document.querySelector("#enabled-ntfy"),
      config: document.querySelector(
        '[data-notification-channel="ntfy"] [data-channel-config]',
      ),
      status: document.querySelector(
        '[data-notification-channel="ntfy"] [data-channel-status]',
      ),
      topic: document.querySelector("#ntfy-topic"),
      token: document.querySelector("#ntfy-token"),
      clear: document.querySelector("#clear-ntfy"),
    },
    telegram: {
      root: document.querySelector('[data-notification-channel="telegram"]'),
      enabled: document.querySelector("#enabled-telegram"),
      config: document.querySelector(
        '[data-notification-channel="telegram"] [data-channel-config]',
      ),
      status: document.querySelector(
        '[data-notification-channel="telegram"] [data-channel-status]',
      ),
      botToken: document.querySelector("#telegram-bot-token"),
      chatId: document.querySelector("#telegram-chat-id"),
      clear: document.querySelector("#clear-telegram"),
    },
    wecom: {
      root: document.querySelector('[data-notification-channel="wecom"]'),
      enabled: document.querySelector("#enabled-wecom"),
      config: document.querySelector(
        '[data-notification-channel="wecom"] [data-channel-config]',
      ),
      status: document.querySelector(
        '[data-notification-channel="wecom"] [data-channel-status]',
      ),
      key: document.querySelector("#wecom-key"),
      clear: document.querySelector("#clear-wecom"),
    },
    wecomApp: {
      root: document.querySelector('[data-notification-channel="wecomApp"]'),
      enabled: document.querySelector("#enabled-wecom-app"),
      config: document.querySelector(
        '[data-notification-channel="wecomApp"] [data-channel-config]',
      ),
      status: document.querySelector(
        '[data-notification-channel="wecomApp"] [data-channel-status]',
      ),
      corpId: document.querySelector("#wecom-app-corp-id"),
      secret: document.querySelector("#wecom-app-secret"),
      agentId: document.querySelector("#wecom-app-agent-id"),
      toUser: document.querySelector("#wecom-app-to-user"),
      clear: document.querySelector("#clear-wecom-app"),
    },
    dingtalk: {
      root: document.querySelector('[data-notification-channel="dingtalk"]'),
      enabled: document.querySelector("#enabled-dingtalk"),
      config: document.querySelector(
        '[data-notification-channel="dingtalk"] [data-channel-config]',
      ),
      status: document.querySelector(
        '[data-notification-channel="dingtalk"] [data-channel-status]',
      ),
      accessToken: document.querySelector("#dingtalk-access-token"),
      secret: document.querySelector("#dingtalk-secret"),
      clear: document.querySelector("#clear-dingtalk"),
    },
  },
  checkCron: document.querySelector("#check-cron"),
  staleCompletionDays: document.querySelector("#stale-completion-days"),
  episodeNotificationWindow: document.querySelector(
    "#episode-notification-window",
  ),
  discoveryReminderDuration: document.querySelector(
    "#discovery-reminder-duration",
  ),
  discoveryReminderUnit: document.querySelector(
    "#discovery-reminder-unit",
  ),
  discoveryReminderCron: document.querySelector(
    "#discovery-reminder-cron",
  ),
  discoveryReminderStatus: document.querySelector(
    "[data-discovery-reminder-status]",
  ),
  settingsFeedback: document.querySelector("#settings-feedback"),
  testNotifications: document.querySelector("#test-notifications"),
  saveSettings: document.querySelector("#save-settings"),
  accessSecurityStatus: document.querySelector("#access-security-status"),
  accessSecuritySummary: document.querySelector("#access-security-summary"),
  accessCurrentAccount: document.querySelector("#access-current-account"),
  accessCurrentAccountName: document.querySelector(
    "#access-current-account-name",
  ),
  accessCurrentAccountMeta: document.querySelector(
    "#access-current-account-meta",
  ),
  accessAccount: document.querySelector("#access-account"),
  accessUsername: document.querySelector("#access-username"),
  accessCurrentPasswordField: document.querySelector(
    "#access-current-password-field",
  ),
  accessCurrentPassword: document.querySelector("#access-current-password"),
  accessNewPasswordLabel: document.querySelector(
    "#access-new-password-label",
  ),
  accessNewPassword: document.querySelector("#access-new-password"),
  accessConfirmPassword: document.querySelector(
    "#access-confirm-password",
  ),
  accessSecurityFeedback: document.querySelector(
    "#access-security-feedback",
  ),
  saveAccessCredentials: document.querySelector(
    "#save-access-credentials",
  ),
  logoutAccess: document.querySelector("#logout-access"),
  systemVersion: document.querySelector("#system-version"),
  systemVersionDetail: document.querySelector("#system-version-detail"),
  systemInstalledRow: document.querySelector("#system-installed-row"),
  systemInstalledVersion: document.querySelector("#system-installed-version"),
  systemUpdateStatus: document.querySelector("#system-update-status"),
  systemUpdateLink: document.querySelector("#system-update-link"),
  systemRepositoryLink: document.querySelector("#system-repository-link"),
  systemReleasesLink: document.querySelector("#system-releases-link"),
  checkSystemUpdate: document.querySelector("#check-system-update"),
  seasonDialog: document.querySelector("#season-dialog"),
  seasonForm: document.querySelector("#season-form"),
  seasonShareInput: document.querySelector("#season-share-input"),
  seasonFeedback: document.querySelector("#season-feedback"),
  seasonContext: document.querySelector("#season-context"),
  seasonGroupId: document.querySelector("#season-group-id"),
  seasonSubmit: document.querySelector("#season-submit"),
  statusDialog: document.querySelector("#status-dialog"),
  statusForm: document.querySelector("#status-form"),
  statusContext: document.querySelector("#status-context"),
  statusFeedback: document.querySelector("#status-feedback"),
  statusSubmit: document.querySelector("#status-submit"),
  deleteDialog: document.querySelector("#delete-dialog"),
  deleteForm: document.querySelector("#delete-form"),
  deleteContext: document.querySelector("#delete-context"),
  deleteFeedback: document.querySelector("#delete-feedback"),
  deleteSubmit: document.querySelector("#delete-submit"),
  toast: document.querySelector("#toast"),
  pageProgress: document.querySelector("#page-progress"),
};

const appState = {
  dashboard: null,
  activeSubscriptionId: null,
  expandedSubscriptionIds: new Set(),
  statusGlowObserver: null,
  subscriptionLoadObserver: null,
  subscriptionRenderLimit: 20,
  subscriptionRenderContext: "",
  subscriptionVisibleCount: 0,
  loading: false,
  toastTimer: null,
  toastHideTimer: null,
  listMotionTimer: null,
  notificationItems: [],
  notificationItemsMarkup: "",
  notificationItemSequence: 0,
  activeNotificationId: null,
  activeNotificationTemplate: null,
  notificationDrag: null,
  hasRenderedSubscriptionList: false,
  screenshotFiles: [],
  screenshotItems: [],
  screenshotPreparing: false,
  screenshotAnalyzing: false,
  screenshotImporting: false,
  screenshotFinished: false,
  screenshotSequence: 0,
  screenshotRunId: 0,
  screenshotReturnFocus: null,
  batchCheck: {
    pollTimer: null,
    polling: false,
    failures: 0,
    announceResult: false,
    jobId: "",
    lastProgress: null,
  },
  operationProgress: {
    screenshotImport: null,
    accountSync: null,
  },
  account: {
    controller: null,
    pollTimer: null,
    loginRetryTimer: null,
    qrImageRetryTimer: null,
    pollFailures: 0,
    requestGeneration: 0,
    loginId: "",
    loginExpiresAt: "",
    loginStatus: "idle",
    loginMethod: "qr",
    smsLoginId: "",
    smsStatus: "idle",
    smsRetryAfterSeconds: 0,
    smsPollTimer: null,
    smsCountdownTimer: null,
    smsBusy: false,
    smsQrFallbackRequired: false,
    data: null,
    sync: null,
    busy: false,
    returnFocus: null,
  },
  dashboardRefresh: {
    timer: null,
    eventTimer: null,
    inFlight: false,
    failures: 0,
    fingerprint: "",
    requestSequence: 0,
    activeRequests: 0,
  },
  addDialogReturnFocus: null,
  settingsTab: "account",
  templateFocusedField: null,
  templateSelection: { start: 0, end: 0 },
  accessSecurity: {
    configured: false,
    authenticated: false,
    account: "",
    username: "",
    updatedAt: null,
    loaded: false,
    loading: false,
  },
  systemSettings: {
    loaded: false,
    loading: false,
    info: null,
  },
  authRedirecting: false,
  watchlistUpdateFilter: false,
  watchlistSearch: {
    activeIndex: -1,
    open: false,
    query: "",
    results: [],
    selectedId: null,
  },
  seriesSearch: {
    activeIndex: -1,
    controller: null,
    lastQuery: "",
    loading: false,
    open: false,
    requestId: 0,
    results: [],
    selected: null,
    timer: null,
  },
};

const SERIES_SEARCH_DELAY_MS = 320;
const SERIES_SEARCH_MAX_QUERY_LENGTH = 30;
const DEFAULT_REQUEST_TIMEOUT_MS = 20_000;
const DASHBOARD_REQUEST_TIMEOUT_MS = 12_000;
const DASHBOARD_REFRESH_INTERVAL_MS = 30_000;
const DASHBOARD_REFRESH_MAX_BACKOFF_MS = 120_000;
const DASHBOARD_REFRESH_EVENT_DEBOUNCE_MS = 250;
const SETTINGS_REQUEST_TIMEOUT_MS = 15_000;
const SCREENSHOT_ANALYZE_TIMEOUT_MS = 70_000;
const SCREENSHOT_IMPORT_TIMEOUT_MS = 180_000;
const LONG_ACTION_TIMEOUT_MS = 120_000;
const CHECK_ALL_TIMEOUT_MS = 20_000;
const CHECK_STATUS_TIMEOUT_MS = 12_000;
const CHECK_STATUS_POLL_INTERVAL_MS = 1_500;
const CHECK_STATUS_MAX_BACKOFF_MS = 10_000;
const CHECK_SPIN_DURATION_MS = 720;
const OPERATION_STATUS_POLL_INTERVAL_MS = 1_200;
const OPERATION_STATUS_MAX_BACKOFF_MS = 8_000;
const OPERATION_STATUS_TIMEOUT_MS = 10_000;
const TASK_PROGRESS_AUTO_HIDE_MS = 2_200;
const ACCOUNT_POLL_INTERVAL_MS = 2_000;
const ACCOUNT_LOGIN_RETRY_DELAY_MS = 700;
const ACCOUNT_QR_IMAGE_RETRY_DELAY_MS = 500;
const ACCOUNT_SMS_DEFAULT_RETRY_SECONDS = 60;
const ACCOUNT_STATUS_TIMEOUT_MS = 20_000;
const ACCOUNT_SYNC_TIMEOUT_MS = 180_000;
const DEFAULT_CHECK_CRON = "11 0,6,10,12,18 * * *";
const DEFAULT_STALE_COMPLETION_DAYS = 90;
const DEFAULT_EPISODE_NOTIFICATION_WINDOW_MINUTES = 0;
const DEFAULT_DISCOVERY_REMINDER_DURATION_MINUTES = 2 * 24 * 60;
const DEFAULT_DISCOVERY_REMINDER_CRON = "0 */4 * * *";
const DEFAULT_ACCOUNT_SYNC_CRON = "50 23 * * *";
const DEFAULT_SUBSCRIPTION_RENDER_LIMIT = 20;
const SUBSCRIPTION_LOAD_MORE_SIZE = 10;
const MAX_NOTIFICATION_TEMPLATE_TITLE_LENGTH = 80;
const MAX_NOTIFICATION_TEMPLATE_BODY_LENGTH = 1_200;
const MAX_NOTIFICATION_TEMPLATE_LINE_LENGTH = 300;
const taskProgressHideTimers = new WeakMap();

const notificationTemplateLabels = Object.freeze({
  detailed: "单系列详情",
  batch: "批量汇总",
  reminder: "持续提醒",
});
const notificationTemplateDescriptions = Object.freeze({
  detailed: "手动检查单个系列时使用",
  batch: "定时检查或延迟汇总时使用",
  reminder: "持续提醒有效期内的重复消息使用",
});
const notificationTemplateDefaults = Object.freeze({
  detailed: Object.freeze({
    title: "{defaultTitle}",
    body: "检查时间：{checkTime}\n\n{updates}\n\n当前共收录 {seasonCount} 季。",
    seasonLine:
      "发现新季：《{seasonTitle}》，当前 {episodeCount} 集。{timingDetails}",
    episodeLine:
      "集数更新：《{seasonTitle}》更新到第 {episodeCount} 集{episodeChangeText}。{timingDetails}",
    completedLine:
      "系列完结：共 {seasonCount} 季，合计 {episodeCount} 集。{timingDetails}",
  }),
  batch: Object.freeze({
    title: "发现更新｜{updateCount} 部",
    body: "{updates}",
    seasonLine:
      "{notificationItemTitle} {compactUpdateDetail} {compactUpdatedAt}",
    episodeLine:
      "{notificationItemTitle} {compactUpdateDetail} {compactUpdatedAt}",
    completedLine:
      "{notificationItemTitle} {compactUpdateDetail} {compactUpdatedAt}",
  }),
  reminder: Object.freeze({
    title: "更新提醒｜{updateCount} 部",
    body: "{updates}",
    seasonLine:
      "{notificationItemTitle} {compactUpdateDetail} {compactUpdatedAt}",
    episodeLine:
      "{notificationItemTitle} {compactUpdateDetail} {compactUpdatedAt}",
    completedLine:
      "{notificationItemTitle} {compactUpdateDetail} {compactUpdatedAt}",
  }),
});
const notificationTemplateFieldOrder = Object.freeze([
  "title",
  "body",
  "seasonLine",
  "episodeLine",
  "completedLine",
]);
const notificationTemplateLineVariables = Object.freeze([
  "appName",
  "seriesTitle",
  "seasonTitle",
  "eventLabel",
  "episodeCount",
  "addedEpisodeCount",
  "episodeChangeText",
  "seasonCount",
  "updatedAt",
  "updatedDate",
  "updatedTime",
  "compactUpdatedAt",
  "notificationItemTitle",
  "compactUpdateDetail",
  "timingDetails",
  "updateText",
]);
const notificationTemplateShellVariables = Object.freeze({
  detailed: Object.freeze([
    "appName",
    "defaultTitle",
    "seriesTitle",
    "checkTime",
    "updates",
    "seasonCount",
    "updateCount",
    "updateDate",
    "updateTime",
  ]),
  batch: Object.freeze([
    "appName",
    "defaultTitle",
    "checkTime",
    "updateCount",
    "updates",
    "updateDate",
    "updateTime",
  ]),
  reminder: Object.freeze([
    "appName",
    "defaultTitle",
    "reminderTime",
    "updateCount",
    "updates",
    "updateDate",
    "updateTime",
  ]),
});
const notificationTemplateFieldVariables = Object.freeze({
  detailed: Object.freeze({
    title: notificationTemplateShellVariables.detailed,
    body: notificationTemplateShellVariables.detailed,
    seasonLine: notificationTemplateLineVariables,
    episodeLine: notificationTemplateLineVariables,
    completedLine: notificationTemplateLineVariables,
  }),
  batch: Object.freeze({
    title: notificationTemplateShellVariables.batch,
    body: notificationTemplateShellVariables.batch,
    seasonLine: notificationTemplateLineVariables,
    episodeLine: notificationTemplateLineVariables,
    completedLine: notificationTemplateLineVariables,
  }),
  reminder: Object.freeze({
    title: notificationTemplateShellVariables.reminder,
    body: notificationTemplateShellVariables.reminder,
    seasonLine: notificationTemplateLineVariables,
    episodeLine: notificationTemplateLineVariables,
    completedLine: notificationTemplateLineVariables,
  }),
});
const notificationTemplateFieldLabels = Object.freeze({
  title: "标题",
  body: "正文",
  seasonLine: "新季条目",
  episodeLine: "集更新条目",
  completedLine: "完结条目",
});
const notificationTemplateFieldMaxLengths = Object.freeze({
  title: MAX_NOTIFICATION_TEMPLATE_TITLE_LENGTH,
  body: MAX_NOTIFICATION_TEMPLATE_BODY_LENGTH,
  seasonLine: MAX_NOTIFICATION_TEMPLATE_LINE_LENGTH,
  episodeLine: MAX_NOTIFICATION_TEMPLATE_LINE_LENGTH,
  completedLine: MAX_NOTIFICATION_TEMPLATE_LINE_LENGTH,
});
const notificationTemplateVariableLabels = Object.freeze({
  appName: "助手名称",
  defaultTitle: "默认标题",
  seriesTitle: "系列名称",
  seasonTitle: "官方季标题",
  checkTime: "检查时间",
  reminderTime: "提醒时间",
  updateCount: "更新数量",
  updates: "更新明细",
  seasonCount: "季数",
  eventLabel: "事件类型",
  episodeCount: "当前总集数",
  addedEpisodeCount: "本次新增集数",
  episodeChangeText: "新增集数说明",
  updatedAt: "内容更新时间",
  updatedDate: "更新日期",
  updatedTime: "更新时间",
  compactUpdatedAt: "紧凑更新时间",
  notificationItemTitle: "条目名称",
  compactUpdateDetail: "集数或完结摘要",
  timingDetails: "时间详情（含换行）",
  updateDate: "批次日期",
  updateTime: "批次时间",
  updateText: "默认更新行",
});
const notificationTemplateExampleEvents = Object.freeze({
  season: Object.freeze({
    defaultLine: "万妖图录传第七季 80集 11-01 00:04",
    variables: Object.freeze({
      appName: "短剧助手",
      seriesTitle: "万妖图录传",
      seasonTitle: "万妖图录传第七季",
      eventLabel: "新季",
      episodeCount: 80,
      addedEpisodeCount: 0,
      episodeChangeText: "",
      seasonCount: 7,
      updatedAt: "2026-11-01 00:04",
      updatedDate: "2026-11-01",
      updatedTime: "00:04",
      compactUpdatedAt: "11-01 00:04",
      notificationItemTitle: "万妖图录传第七季",
      compactUpdateDetail: "80集",
      timingDetails:
        "\n  季上线：2026-11-01 00:04；检测到新季：2026-11-01 00:04",
      updateText: "万妖图录传第七季 80集 11-01 00:04",
    }),
  }),
  episode: Object.freeze({
    defaultLine: "太玄胎珠传第六季 +2集 11-01 08:20",
    variables: Object.freeze({
      appName: "短剧助手",
      seriesTitle: "太玄胎珠传",
      seasonTitle: "太玄胎珠传第六季",
      eventLabel: "集更新",
      episodeCount: 42,
      addedEpisodeCount: 2,
      episodeChangeText: "，新增 2 集",
      seasonCount: 6,
      updatedAt: "2026-11-01 08:20",
      updatedDate: "2026-11-01",
      updatedTime: "08:20",
      compactUpdatedAt: "11-01 08:20",
      notificationItemTitle: "太玄胎珠传第六季",
      compactUpdateDetail: "+2集",
      timingDetails:
        "\n  季上线：2026-10-01 00:04；检测到更新：2026-11-01 08:20",
      updateText: "太玄胎珠传第六季 +2集 11-01 08:20",
    }),
  }),
  completed: Object.freeze({
    defaultLine: "苏忆穿书 全系列完结 4季/120集 11-01 07:45",
    variables: Object.freeze({
      appName: "短剧助手",
      seriesTitle: "苏忆穿书",
      seasonTitle: "苏忆穿书第四季",
      eventLabel: "系列完结",
      episodeCount: 120,
      addedEpisodeCount: 0,
      episodeChangeText: "",
      seasonCount: 4,
      updatedAt: "2026-11-01 07:45",
      updatedDate: "2026-11-01",
      updatedTime: "07:45",
      compactUpdatedAt: "11-01 07:45",
      notificationItemTitle: "苏忆穿书",
      compactUpdateDetail: "全系列完结 4季/120集",
      timingDetails:
        "\n  季上线：2026-09-01 00:04；确认完结：2026-11-01 07:45",
      updateText: "苏忆穿书 全系列完结 4季/120集 11-01 07:45",
    }),
  }),
});
const notificationTemplateExamples = Object.freeze({
  detailed: {
    defaultTitle: "《万妖图录传》更新详情",
    defaultBodyTemplate:
      "检查时间：{checkTime}\n\n{updates}\n\n当前共收录 {seasonCount} 季。",
    shellVariables: {
      appName: "短剧助手",
      defaultTitle: "《万妖图录传》更新详情",
      seriesTitle: "万妖图录传",
      checkTime: "2026-11-01 08:30",
      seasonCount: 7,
      updateCount: 3,
      updateDate: "2026-11-01",
      updateTime: "08:30",
    },
  },
  batch: {
    defaultTitle: "发现更新｜3 部",
    defaultBodyTemplate: "{updates}",
    shellVariables: {
      appName: "短剧助手",
      defaultTitle: "发现更新｜3 部",
      checkTime: "2026-11-01 08:30",
      updateCount: 3,
      updateDate: "2026-11-01",
      updateTime: "08:30",
    },
  },
  reminder: {
    defaultTitle: "更新提醒｜3 部",
    defaultBodyTemplate: "{updates}",
    shellVariables: {
      appName: "短剧助手",
      defaultTitle: "更新提醒｜3 部",
      reminderTime: "2026-11-01 12:00",
      updateCount: 3,
      updateDate: "2026-11-01",
      updateTime: "12:00",
    },
  },
});
const notificationTemplateVariablePattern =
  /\{([A-Za-z][A-Za-z0-9]*)\}/g;

const notificationChannelOrder = [
  "bark",
  "ntfy",
  "telegram",
  "wecom",
  "wecomApp",
  "dingtalk",
];
const notificationChannelLabels = {
  bark: "Bark",
  ntfy: "ntfy",
  telegram: "Telegram",
  wecom: "企业微信群机器人",
  wecomApp: "企业微信应用",
  dingtalk: "钉钉",
};
const notificationChannelIconNames = {
  bark: "bell",
  ntfy: "bell",
  telegram: "message",
  wecom: "message",
  wecomApp: "message",
  dingtalk: "message",
};
const notificationTypeDefinitions = Object.freeze({
  bark: Object.freeze({
    description: "发送到 iPhone 上的 Bark App。",
    fields: Object.freeze([
      Object.freeze({
        key: "key",
        label: "Bark key",
        type: "password",
        autocomplete: "new-password",
        placeholder: "粘贴 Bark key",
        help: "只填写 key，不要粘贴完整网址。",
        required: true,
        configured: (item) => Boolean(item.meta?.keyHint),
        validate: (value) =>
          /^[A-Za-z0-9_-]{1,128}$/.test(value)
            ? ""
            : "Bark key 只能包含字母、数字、下划线和短横线。",
      }),
    ]),
  }),
  ntfy: Object.freeze({
    description: "通过 ntfy 推送到手机或桌面。",
    fields: Object.freeze([
      Object.freeze({
        key: "topic",
        label: "Topic",
        type: "text",
        autocomplete: "off",
        autocapitalize: "off",
        spellcheck: false,
        placeholder: "例如 drama-assistant-8f3a",
        help: "仅支持字母、数字、下划线和短横线。",
        required: true,
        configured: (item) => Boolean(item.meta?.topicHint),
        validate: (value) =>
          /^[A-Za-z0-9_-]{1,64}$/.test(value)
            ? ""
            : "Topic 只能包含字母、数字、下划线或短横线，且不能超过 64 个字符。",
      }),
      Object.freeze({
        key: "token",
        label: "Access token",
        optional: true,
        type: "password",
        autocomplete: "new-password",
        placeholder: "留空表示不鉴权",
        help: "配置了私有 ntfy 服务时才需要。",
        required: false,
        configured: (item) => Boolean(item.meta?.tokenConfigured),
        validate: (value) =>
          /^[A-Za-z0-9._~+/=-]{1,512}$/.test(value)
            ? ""
            : "ntfy access token 格式不正确。",
      }),
    ]),
  }),
  telegram: Object.freeze({
    description: "通过 Telegram Bot 发送提醒。",
    fields: Object.freeze([
      Object.freeze({
        key: "botToken",
        label: "Bot token",
        type: "password",
        autocomplete: "new-password",
        placeholder: "从 BotFather 获取",
        help: "格式为数字 ID、冒号和 Bot token。",
        required: true,
        configured: (item) => Boolean(item.meta?.tokenConfigured),
        validate: (value) =>
          /^\d{5,20}:[A-Za-z0-9_-]{20,64}$/.test(value)
            ? ""
            : "Telegram Bot token 格式不正确。",
      }),
      Object.freeze({
        key: "chatId",
        label: "Chat ID",
        type: "text",
        autocomplete: "off",
        autocapitalize: "off",
        spellcheck: false,
        placeholder: "例如 123456789 或 @channel",
        help: "填写接收提醒的私聊、群组或频道 ID。",
        required: true,
        configured: (item) => Boolean(item.meta?.chatIdHint),
        validate: (value) =>
          /^(?:-?\d{1,20}|@[A-Za-z][A-Za-z0-9_]{3,31})$/.test(value)
            ? ""
            : "Telegram chat ID 应为数字 ID 或 @channelusername。",
      }),
    ]),
  }),
  wecom: Object.freeze({
    description: "通过企业微信群机器人发送提醒。",
    fields: Object.freeze([
      Object.freeze({
        key: "key",
        label: "机器人 key",
        type: "password",
        autocomplete: "new-password",
        placeholder: "粘贴企业微信机器人 key",
        help: "只填写 key 参数，不要粘贴完整网址。",
        required: true,
        configured: (item) => Boolean(item.meta?.keyHint),
        validate: (value) =>
          /^[A-Za-z0-9_-]{1,128}$/.test(value)
            ? ""
            : "企业微信机器人 key 格式不正确。",
      }),
    ]),
  }),
  wecomApp: Object.freeze({
    description: "通过企业微信自建应用发送提醒。",
    fields: Object.freeze([
      Object.freeze({
        key: "corpId",
        label: "企业 ID",
        type: "text",
        autocomplete: "off",
        autocapitalize: "off",
        spellcheck: false,
        placeholder: "企业微信管理后台的企业 ID",
        help: "填写企业微信管理后台显示的企业 ID。",
        required: true,
        configured: (item) => Boolean(item.meta?.corpIdConfigured),
        validate: (value) =>
          /^[A-Za-z0-9_-]{1,64}$/.test(value)
            ? ""
            : "企业微信应用的企业 ID 格式不正确。",
      }),
      Object.freeze({
        key: "secret",
        label: "Secret",
        type: "password",
        autocomplete: "new-password",
        placeholder: "自建应用的 Secret",
        help: "填写自建应用的 Secret。",
        required: true,
        configured: (item) => Boolean(item.meta?.secretConfigured),
        validate: (value) =>
          /^[A-Za-z0-9._~+/=-]{1,256}$/.test(value)
            ? ""
            : "企业微信应用的 Secret 格式不正确。",
      }),
      Object.freeze({
        key: "agentId",
        label: "AgentId",
        type: "text",
        inputmode: "numeric",
        autocomplete: "off",
        autocapitalize: "off",
        spellcheck: false,
        placeholder: "例如 1000002",
        help: "填写自建应用的 AgentId。",
        required: true,
        configured: (item) => Boolean(item.meta?.agentIdConfigured),
        validate: (value) => {
          const number = Number(value);
          return /^\d+$/.test(value) &&
            Number.isInteger(number) &&
            number >= 1 &&
            number <= 2_147_483_647
            ? ""
            : "AgentId 必须是正整数。";
        },
      }),
      Object.freeze({
        key: "toUser",
        label: "接收成员",
        type: "text",
        autocomplete: "off",
        autocapitalize: "off",
        spellcheck: false,
        placeholder: "@all 或 UserID1|UserID2",
        help: "填写 @all，或使用 | 分隔的 UserID。",
        required: true,
        configured: (item) => Boolean(item.meta?.toUserConfigured),
        validate: (value) => {
          const members = value.split(/[|,，\s]+/).filter(Boolean);
          const valid =
            members.length > 0 &&
            members.length <= 100 &&
            !(members.includes("@all") && members.length !== 1) &&
            members.every(
              (member) =>
                member.length <= 64 &&
                (member === "@all" ||
                  /^[A-Za-z0-9._-]+$/.test(member)),
            ) &&
            members.join("|").length <= 1024;
          return valid
            ? ""
            : "接收成员仅支持 @all，或使用 | 分隔的 UserID。";
        },
      }),
    ]),
  }),
  dingtalk: Object.freeze({
    description: "通过钉钉群机器人发送提醒。",
    fields: Object.freeze([
      Object.freeze({
        key: "accessToken",
        label: "Access token",
        type: "password",
        autocomplete: "new-password",
        placeholder: "粘贴钉钉机器人 access token",
        help: "只填写 access_token 参数，不要粘贴完整网址。",
        required: true,
        configured: (item) => Boolean(item.meta?.accessTokenConfigured),
        validate: (value) =>
          /^[A-Za-z0-9._~+/=-]{1,256}$/.test(value)
            ? ""
            : "钉钉机器人 access token 格式不正确。",
      }),
      Object.freeze({
        key: "secret",
        label: "加签 Secret",
        optional: true,
        type: "password",
        autocomplete: "new-password",
        placeholder: "启用加签时填写",
        help: "机器人未启用加签时可留空。",
        required: false,
        configured: (item) => Boolean(item.meta?.secretConfigured),
        validate: (value) =>
          /^[A-Za-z0-9._~+/=-]{1,256}$/.test(value)
            ? ""
            : "钉钉机器人加签 Secret 格式不正确。",
      }),
    ]),
  }),
});
const episodeNotificationWindowOptions = new Set([
  0,
  60,
  120,
  360,
  720,
  1440,
]);
const discoveryReminderUnitMinutes = Object.freeze({
  minutes: 1,
  hours: 60,
  days: 1440,
});
const APP_TIME_ZONE = "Asia/Shanghai";
const MAX_RECENT_EVENTS = 100;
const MAX_WATCHLIST_SEARCH_CANDIDATES = 8;
const SETTINGS_TABS = Object.freeze([
  "account",
  "general",
  "notification",
  "security",
  "system",
]);

const icon = (name, className = "icon") =>
  `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-${name}"></use></svg>`;

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderUpdateBadge(updatedSubscriptions, preserve = false) {
  const hasUpdates = updatedSubscriptions.length > 0;
  if (!hasUpdates && !preserve) appState.watchlistUpdateFilter = false;
  const active = appState.watchlistUpdateFilter;
  const button = elements.watchlistUpdateFilter;
  button.disabled = !hasUpdates && !active;
  button.classList.toggle('has-updates', hasUpdates);
  button.classList.toggle('is-active', active);
  button.setAttribute('aria-pressed', String(active));
  button.title = (active ? '取消筛选' : '筛选') + '有更新的系列，共 ' + updatedSubscriptions.length + ' 部';
  button.setAttribute('aria-label', button.title);
  elements.watchlistUpdateFilterBadge.textContent = String(updatedSubscriptions.length);
  elements.watchlistUpdateFilterBadge.hidden = !hasUpdates;
  if (preserve && active) elements.watchlistSummary.textContent = elements.watchlistSummary.textContent.replace(/有更新 \d+ 部/, '有更新 ' + updatedSubscriptions.length + ' 部');
  return active;
}

function safeHttpsUrl(value) {
  try {
    const url = new URL(String(value || ""));
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

function coverImageUrl(coverUrl, seriesId = "") {
  return (
    window.DramaCover?.url(coverUrl, seriesId) ||
    safeHttpsUrl(coverUrl)
  );
}

function coverImageAttributes(coverUrl, seriesId = "") {
  return window.DramaCover?.attributes(coverUrl, seriesId) || "";
}

function formatDate(value) {
  if (!value) {
    return "时间未知";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "时间未知";
  }
  return new Intl.DateTimeFormat("zh-CN", {
    timeZone: APP_TIME_ZONE,
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

function formatDateTime(value) {
  if (!value) {
    return "时间未知";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "时间未知";
  }
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("zh-CN", {
      timeZone: APP_TIME_ZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(date)
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, part.value]),
  );
  return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}`;
}

function formatRelativeTime(value) {
  if (!value) {
    return "尚未检查";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "时间未知";
  }
  const seconds = Math.round((date.getTime() - Date.now()) / 1000);
  const formatter = new Intl.RelativeTimeFormat("zh-CN", {
    numeric: "auto",
  });
  const ranges = [
    ["year", 31_536_000],
    ["month", 2_592_000],
    ["week", 604_800],
    ["day", 86_400],
    ["hour", 3_600],
    ["minute", 60],
  ];
  for (const [unit, size] of ranges) {
    if (Math.abs(seconds) >= size) {
      return formatter.format(Math.round(seconds / size), unit);
    }
  }
  return "刚刚";
}

function statusMarkup(status) {
  const label =
    status === "updating"
      ? "系列未完结"
      : status === "completed"
        ? "系列已完结"
        : status === "inactive"
          ? "系列已停更"
        : "系列状态未知";
  const iconName =
    status === "completed"
      ? "check"
      : status === "updating"
        ? "layers"
        : status === "inactive"
          ? "pause"
          : "alert";
  return `<span class="status status--${escapeHtml(status)}">${icon(
    iconName,
  )}${label}</span>`;
}

function reminderToggleMarkup(subscription) {
  const reminderMode =
    subscription.reminderMode ||
    (subscription.reminderEnabled === false
      ? "disabled"
      : subscription.reminderMutedForCurrentUpdate === true
        ? "muted"
        : "enabled");
  const hasCurrentUpdate =
    subscription.hasUnreadUpdate === true ||
    subscription.reminderActive === true;
  const nextMode =
    reminderMode === "enabled"
      ? hasCurrentUpdate
        ? "muted"
        : "disabled"
      : reminderMode === "muted"
        ? "disabled"
        : "enabled";
  const reminderActive =
    reminderMode === "enabled" && subscription.reminderActive === true;
  const displayTitle = subscriptionDisplayTitle(subscription);
  const expiresAt = reminderActive
    ? formatDateTime(subscription.reminderExpiresAt)
    : "";
  const actionLabel = {
    enabled: hasCurrentUpdate
      ? `关闭《${displayTitle}》本次更新的提醒`
      : `关闭《${displayTitle}》的全部更新提醒`,
    muted: `关闭《${displayTitle}》的全部更新提醒`,
    disabled: `开启《${displayTitle}》的更新提醒`,
  }[nextMode];
  const stateHint = reminderActive
    ? `提醒已开启，当前提醒有效至 ${expiresAt}`
    : reminderMode === "enabled"
      ? "提醒已开启，当前没有生效中的持续提醒"
      : reminderMode === "muted"
        ? "本次更新已静音，下次有新集或新季时自动恢复"
        : "已关闭全部更新提醒，有更新状态仍会保留";
  const title = `${actionLabel}；当前状态：${stateHint}`;
  const stateClass = reminderActive
    ? "is-active"
    : {
        enabled: "is-enabled",
        muted: "is-muted",
        disabled: "is-off",
      }[reminderMode];
  const iconName = {
    enabled: "bell",
    muted: "bell-minus",
    disabled: "bell-off",
  }[reminderMode];

  return `
    <button
      class="reminder-toggle ${stateClass}"
      type="button"
      data-action="reminder"
      data-reminder-mode="${reminderMode}"
      data-next-reminder-mode="${nextMode}"
      aria-label="${escapeHtml(title)}"
      title="${escapeHtml(title)}"
    >
      ${icon(iconName)}
      <span class="sr-only" data-button-label>${escapeHtml(actionLabel)}</span>
    </button>
  `;
}

function updateStatusMarkup(subscription) {
  const hasUnreadUpdate = subscription.hasUnreadUpdate === true;
  const label = hasUnreadUpdate ? "有更新" : "已观看";
  const hint = hasUnreadUpdate ? "点按标记已看" : "点按恢复更新";
  const iconName = hasUnreadUpdate ? "play" : "check";
  const lastWatchedNote = subscription.lastWatchedAt
    ? `；最后标记已看：${formatDate(subscription.lastWatchedAt)}`
    : "";
  const title = hasUnreadUpdate
    ? `将《${subscriptionDisplayTitle(subscription)}》标记为已观看${lastWatchedNote}`
    : `将《${subscriptionDisplayTitle(subscription)}》恢复为有更新${lastWatchedNote}`;
  return `
    <button
      class="status status-toggle status--${
        hasUnreadUpdate ? "unread" : "watched"
      }"
      type="button"
      data-action="watched"
      data-watched="${hasUnreadUpdate}"
      title="${escapeHtml(title)}"
      aria-label="${escapeHtml(title)}"
    >
      <span class="status-toggle__icon">${icon(iconName)}</span>
      <span class="status-toggle__copy">
        <span class="status-toggle__label" data-button-label>${label}</span>
        <span class="status-toggle__hint">${hint}</span>
      </span>
    </button>
  `;
}

function subscriptionDisplayTitle(subscription) {
  return (
    subscription?.displayTitle ||
    subscription?.firstSeasonTitle ||
    subscription?.title ||
    "未命名短剧"
  );
}

function normalizeWatchlistSearchValue(value) {
  return String(value ?? "")
    .normalize("NFKC")
    .toLocaleLowerCase("zh-CN")
    .replaceAll("ü", "v")
    .replace(/[\s·・'’]+/g, "");
}

function watchlistSearchTerms(value) {
  return String(value ?? "")
    .split(/\s+/)
    .map(normalizeWatchlistSearchValue)
    .filter(Boolean);
}

function watchlistSubsequenceScore(query, target, baseScore) {
  if (query.length < 2 || target.length < query.length) {
    return 0;
  }
  let queryIndex = 0;
  let firstMatch = -1;
  let lastMatch = -1;
  for (let index = 0; index < target.length; index += 1) {
    if (target[index] !== query[queryIndex]) {
      continue;
    }
    if (firstMatch < 0) {
      firstMatch = index;
    }
    lastMatch = index;
    queryIndex += 1;
    if (queryIndex === query.length) {
      const span = lastMatch - firstMatch + 1;
      return Math.max(
        1,
        baseScore -
          (target.length - query.length) * 2 -
          (span - query.length) * 5,
      );
    }
  }
  return 0;
}

function watchlistFieldScore(field, query, scores) {
  let best = 0;
  for (const term of watchlistSearchTerms(field)) {
    if (term === query) {
      best = Math.max(best, scores.exact);
    } else if (term.startsWith(query)) {
      best = Math.max(best, scores.prefix);
    } else if (term.includes(query)) {
      best = Math.max(best, scores.contains);
    }
  }
  return best;
}

function watchlistSubscriptionScore(subscription, query) {
  const title = normalizeWatchlistSearchValue(
    subscriptionDisplayTitle(subscription),
  );
  const searchText =
    subscription.searchText || normalizeWatchlistSearchValue(title);
  const searchPinyin =
    subscription.searchPinyin || normalizeWatchlistSearchValue(title);
  const searchInitials =
    subscription.searchInitials || normalizeWatchlistSearchValue(title);

  let score = Math.max(
    watchlistFieldScore(title, query, {
      exact: 1200,
      prefix: 1100,
      contains: 1000,
    }),
    watchlistFieldScore(searchText, query, {
      exact: 980,
      prefix: 940,
      contains: 900,
    }),
    watchlistFieldScore(searchPinyin, query, {
      exact: 900,
      prefix: 850,
      contains: 800,
    }),
    watchlistFieldScore(searchInitials, query, {
      exact: 760,
      prefix: 720,
      contains: 680,
    }),
  );

  for (const term of watchlistSearchTerms(searchText)) {
    score = Math.max(
      score,
      watchlistSubsequenceScore(query, term, 480),
    );
  }
  for (const term of watchlistSearchTerms(searchPinyin)) {
    score = Math.max(
      score,
      watchlistSubsequenceScore(query, term, 430),
    );
  }
  for (const term of watchlistSearchTerms(searchInitials)) {
    score = Math.max(
      score,
      watchlistSubsequenceScore(query, term, 400),
    );
  }
  return score;
}

function watchlistSearchMatches(subscriptions) {
  const search = appState.watchlistSearch;
  const query = normalizeWatchlistSearchValue(search.query);
  if (!query) {
    return subscriptions.map((subscription) => ({
      score: 0,
      subscription,
    }));
  }

  if (search.selectedId) {
    const selected = subscriptions.find(
      (subscription) => subscription.id === search.selectedId,
    );
    if (selected) {
      return [{ score: 0, subscription: selected }];
    }
    search.selectedId = null;
  }

  return subscriptions
    .map((subscription) => ({
      score: watchlistSubscriptionScore(subscription, query),
      subscription,
    }))
    .filter((match) => match.score > 0)
    .sort((left, right) => {
      if (right.score !== left.score) {
        return right.score - left.score;
      }
      return (
        (latestSubscriptionUpdate(right.subscription)?.timestamp || 0) -
        (latestSubscriptionUpdate(left.subscription)?.timestamp || 0)
      );
    });
}

function setWatchlistSearchOpen(open) {
  const search = appState.watchlistSearch;
  const shouldOpen =
    Boolean(open) && Boolean(normalizeWatchlistSearchValue(search.query));
  search.open = shouldOpen;
  elements.watchlistSearchPanel.hidden = !shouldOpen;
  elements.watchlistSearchInput.setAttribute(
    "aria-expanded",
    String(shouldOpen),
  );
  if (!shouldOpen) {
    elements.watchlistSearchInput.removeAttribute("aria-activedescendant");
  }
}

function setWatchlistSearchActive(index, { scroll = false } = {}) {
  const search = appState.watchlistSearch;
  const options = [
    ...elements.watchlistSearchList.querySelectorAll("[role='option']"),
  ];
  if (!options.length) {
    search.activeIndex = -1;
    elements.watchlistSearchInput.removeAttribute("aria-activedescendant");
    return;
  }
  const requestedIndex = Number(index);
  const nextIndex = Number.isFinite(requestedIndex)
    ? (requestedIndex + options.length) % options.length
    : 0;
  search.activeIndex = nextIndex;
  options.forEach((option, optionIndex) => {
    const active = optionIndex === nextIndex;
    option.dataset.active = active ? "true" : "false";
    option.setAttribute("aria-selected", String(active));
  });
  elements.watchlistSearchInput.setAttribute(
    "aria-activedescendant",
    options[nextIndex].id,
  );
  if (scroll) {
    options[nextIndex].scrollIntoView({ block: "nearest" });
  }
}

function renderWatchlistSearchCandidate(subscription, index) {
  const displayTitle = subscriptionDisplayTitle(subscription);
  const latestSeason =
    subscription.seasons?.find(
      (season) => season.seriesId === subscription.latestSeasonId,
    ) || subscription.seasons?.[0];
  const latestUpdate = latestSubscriptionUpdate(subscription);
  const coverUrl = safeHttpsUrl(latestSeason?.coverUrl || subscription.coverUrl);
  const coverSrc = coverImageUrl(coverUrl, latestSeason?.seriesId);
  const cover = coverSrc
    ? `<img class="watchlist-search-result__cover" src="${escapeHtml(
        coverSrc,
      )}" ${coverImageAttributes(
        coverUrl,
        latestSeason?.seriesId,
      )} alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">`
    : "";
  const coverFallback = `<span class="watchlist-search-result__placeholder" data-cover-fallback ${
    coverSrc ? "hidden" : ""
  } aria-hidden="true">${icon(
        "tv",
      )}</span>`;
  const meta = [
    latestSeason?.title ? `最新 ${latestSeason.title}` : "季信息未知",
    latestUpdate
      ? formatDateTime(latestUpdate.value)
      : "更新时间未知",
  ].join(" · ");

  return `
    <li
      class="watchlist-search-result"
      id="watchlist-search-option-${index}"
      role="option"
      aria-selected="false"
      data-active="false"
      data-watchlist-search-index="${index}"
      title="只显示《${escapeHtml(displayTitle)}》"
    >
      ${cover}${coverFallback}
      <span class="watchlist-search-result__body">
        <span class="watchlist-search-result__title">${escapeHtml(
          displayTitle,
        )}</span>
        <span class="watchlist-search-result__meta">${escapeHtml(
          meta,
        )}</span>
      </span>
      ${icon("chevron-right", "icon watchlist-search-result__arrow")}
    </li>
  `;
}

function renderWatchlistSearchCandidates(matches) {
  const search = appState.watchlistSearch;
  const query = normalizeWatchlistSearchValue(search.query);
  elements.watchlistSearchClear.hidden = !search.query;
  if (!query) {
    search.activeIndex = -1;
    search.results = [];
    elements.watchlistSearchStatus.textContent = "";
    elements.watchlistSearchList.replaceChildren();
    elements.watchlistSearchList.hidden = true;
    setWatchlistSearchOpen(false);
    return;
  }

  search.results = matches
    .slice(0, MAX_WATCHLIST_SEARCH_CANDIDATES)
    .map((match) => match.subscription);
  if (!search.results.length) {
    search.activeIndex = -1;
    elements.watchlistSearchStatus.textContent =
      "没有找到匹配的追更短剧，请换个剧名、全拼或首字母。";
    elements.watchlistSearchList.replaceChildren();
    elements.watchlistSearchList.hidden = true;
    setWatchlistSearchOpen(search.open);
    return;
  }

  elements.watchlistSearchStatus.textContent =
    matches.length > search.results.length
      ? `找到 ${matches.length} 个系列，优先显示前 ${search.results.length} 个。`
      : `找到 ${matches.length} 个系列。`;
  elements.watchlistSearchList.innerHTML = search.results
    .map(renderWatchlistSearchCandidate)
    .join("");
  elements.watchlistSearchList.hidden = false;
  if (search.activeIndex >= search.results.length) {
    search.activeIndex = -1;
  }
  setWatchlistSearchOpen(search.open);
  if (search.open && search.activeIndex >= 0) {
    setWatchlistSearchActive(search.activeIndex);
  }
}

function selectWatchlistSearchCandidate(index) {
  const search = appState.watchlistSearch;
  const subscription = search.results[Number(index)];
  if (!subscription) {
    return;
  }
  const title = subscriptionDisplayTitle(subscription);
  search.query = title;
  search.selectedId = subscription.id;
  search.activeIndex = -1;
  search.open = false;
  elements.watchlistSearchInput.value = title;
  renderDashboard({ listMotion: "search" });
  elements.watchlistSearchInput.focus({ preventScroll: true });
}

function clearWatchlistSearch({ focus = true } = {}) {
  const search = appState.watchlistSearch;
  search.query = "";
  search.selectedId = null;
  search.activeIndex = -1;
  search.open = false;
  search.results = [];
  elements.watchlistSearchInput.value = "";
  renderDashboard({ listMotion: "search" });
  if (focus) {
    elements.watchlistSearchInput.focus({ preventScroll: true });
  }
}

function sourceLabel(source) {
  if (source === "album") {
    return "官方多季";
  }
  if (source === "recommendation") {
    return "自动发现";
  }
  if (source === "manual") {
    return "手动确认";
  }
  return "分享添加";
}

function seasonProgressLabel(season) {
  const episodeCount = Math.max(
    0,
    Number(
      season?.highWaterEpisodeCount ??
        season?.episodeCount ??
        (season?.status === "completed" ? season?.totalEpisodeCount : 0),
    ) || 0,
  );
  if (season?.status === "completed") {
    return episodeCount > 0
      ? `已完结 · 共 ${episodeCount} 集`
      : "已完结 · 集数未知";
  }
  const progressLabel =
    episodeCount > 0 ? `更新至 ${episodeCount} 集` : "集数未知";
  return season?.status === "unknown"
    ? `${progressLabel} · 状态未知`
    : progressLabel;
}

function seasonProgressMeta(season) {
  const progressLabel = seasonProgressLabel(season);
  const pageEpisodeCount = Math.max(0, Number(season?.episodeCount) || 0);
  const highWaterEpisodeCount = Math.max(
    0,
    Number(season?.highWaterEpisodeCount) || 0,
  );
  return pageEpisodeCount !== highWaterEpisodeCount
    ? `${progressLabel} · 页面当前 ${pageEpisodeCount} 集`
    : progressLabel;
}

function seasonSourceMeta(season) {
  const source = sourceLabel(season.source);
  const pageEpisodeCount = Math.max(0, Number(season?.episodeCount) || 0);
  const highWaterEpisodeCount = Math.max(
    0,
    Number(season?.highWaterEpisodeCount) || 0,
  );
  return pageEpisodeCount !== highWaterEpisodeCount
    ? `${source} · 页面当前 ${pageEpisodeCount} 集`
    : source;
}

function seasonUpdateRule(season) {
  if (season?.status === "completed") {
    return "";
  }
  return String(season?.updateRule || "").trim();
}

function seasonUpdateRuleMarkup(season) {
  const updateRule = seasonUpdateRule(season);
  if (!updateRule) {
    return "";
  }
  return `
    <p class="season-update-rule">
      <span class="season-update-rule__label">更新规则</span>
      <span>${escapeHtml(updateRule)}</span>
    </p>
  `;
}

function enabledNotificationLabels(settings) {
  const notifications = settings?.notifications;
  if (Array.isArray(notifications?.items)) {
    const labels = new Set();
    for (const item of notifications.items) {
      if (
        item?.enabled === true &&
        notificationChannelOrder.includes(item.type)
      ) {
        labels.add(notificationChannelLabels[item.type]);
      }
    }
    return [...labels];
  }
  return notificationChannelOrder
    .filter((channel) => notifications?.[channel]?.enabled)
    .map((channel) => notificationChannelLabels[channel]);
}

function notificationStateLabel(settings) {
  const labels = enabledNotificationLabels(settings);
  if (!labels.length) {
    return "未配置";
  }
  if (labels.length <= 2) {
    return labels.join("、");
  }
  return `${labels[0]} +${labels.length - 1}`;
}

function hasEnabledNotifications(settings) {
  return enabledNotificationLabels(settings).length > 0;
}

async function requestJson(path, options = {}) {
  const {
    headers = {},
    timeoutMs = DEFAULT_REQUEST_TIMEOUT_MS,
    signal: callerSignal,
    ...requestOptions
  } = options;
  const controller = new AbortController();
  let timedOut = false;
  const timeout =
    Number.isFinite(timeoutMs) && timeoutMs > 0
      ? setTimeout(() => {
          timedOut = true;
          controller.abort();
        }, timeoutMs)
      : null;
  const abortFromCaller = () => controller.abort();
  if (callerSignal?.aborted) {
    controller.abort();
  } else {
    callerSignal?.addEventListener("abort", abortFromCaller, {
      once: true,
    });
  }

  try {
    const response = await fetch(path, {
      ...requestOptions,
      signal: controller.signal,
      headers: {
        "content-type": "application/json",
        accept: "application/json",
        ...headers,
      },
    });
    let payload = {};
    try {
      payload = await response.json();
    } catch {
      // The status code still gives the caller a useful failure path.
    }
    if (!response.ok) {
      const error = new Error(
        payload?.error?.message || `请求失败（HTTP ${response.status}）。`,
      );
      error.code = payload?.error?.code || "REQUEST_FAILED";
      error.status = response.status;
      error.retryAfterSeconds =
        payload?.error?.retryAfterSeconds ??
        Number(response.headers.get("retry-after")) ??
        null;
      if (
        error.code === "ACCESS_AUTH_REQUIRED" &&
        !appState.authRedirecting
      ) {
        appState.authRedirecting = true;
        const next = `${
          window.location.pathname
        }${window.location.search}${window.location.hash}`;
        window.location.assign(`/login?next=${encodeURIComponent(next)}`);
      }
      throw error;
    }
    return payload;
  } catch (error) {
    if (timedOut) {
      const timeoutError = new Error("请求超时，请检查网络后重试。");
      timeoutError.code = "REQUEST_TIMEOUT";
      throw timeoutError;
    }
    throw error;
  } finally {
    if (timeout !== null) {
      clearTimeout(timeout);
    }
    callerSignal?.removeEventListener("abort", abortFromCaller);
  }
}

function normalizedProgressContainers(containers) {
  return (Array.isArray(containers) ? containers : [containers]).filter(
    Boolean,
  );
}

function progressNumber(value) {
  if (value === null || value === undefined || value === "") {
    return null;
  }
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function progressNumberText(value) {
  return Number.isInteger(value)
    ? String(value)
    : String(Math.round(value * 10) / 10);
}

function taskProgressCountText(current, total, state = "running") {
  const currentValue = progressNumber(current);
  const totalValue = progressNumber(total);
  if (currentValue !== null && totalValue !== null) {
    const safeCurrent = Math.min(
      Math.max(0, currentValue),
      Math.max(0, totalValue),
    );
    return `${progressNumberText(safeCurrent)}/${progressNumberText(
      Math.max(0, totalValue),
    )}`;
  }
  if (currentValue !== null) {
    return `${progressNumberText(Math.max(0, currentValue))} 项`;
  }
  if (state === "success") {
    return "已完成";
  }
  if (state === "error") {
    return "已停止";
  }
  return "进行中";
}

function compactTaskProgressLabel(value) {
  const label = String(value || "").trim();
  if (!label) {
    return "";
  }
  const labels = {
    等待后台开始检查: "准备检查",
    正在批量发现新季和最新集数: "读取官方数据",
    正在读取官方新季和最新集数: "读取官方数据",
    官方新季和最新集数已读取: "官方数据已读取",
    正在检查更新: "检查更新",
    正在生成更新提醒: "生成提醒",
    更新提醒处理完成: "提醒已处理",
    当前检查无需发送更新提醒: "无需发送提醒",
    正在保存检查结果: "保存结果",
    检查结果已保存: "检查完成",
  };
  if (labels[label]) {
    return labels[label];
  }
  const checkedCount = label.match(
    /^(?:已检查|已完成)\s+(\d+)\s*\/\s*(\d+)\s*部系列$/,
  );
  if (checkedCount) {
    return `已检查 ${checkedCount[1]}/${checkedCount[2]}`;
  }
  if (/^正在检查《.+》$/.test(label)) {
    return "检查更新";
  }
  return label;
}

function setTaskProgressMeter(container, scope, meter, state = "running") {
  const label = container.querySelector(`[data-${scope}-label]`);
  const count = container.querySelector(`[data-${scope}-count]`);
  const track = container.querySelector(`[data-${scope}-track]`);
  const fill = container.querySelector(`[data-${scope}-fill]`);
  if (!label || !count || !track || !fill) {
    return;
  }

  const current = progressNumber(meter?.current);
  const total = progressNumber(meter?.total);
  const hasTotal = total !== null && total >= 0;
  const hasCurrent = current !== null;
  const rawMeterLabel = String(meter?.label || "").trim();
  const fallbackMeterLabel =
    scope === "overall"
      ? "总进度"
      : state === "success"
        ? "任务结果"
        : state === "error"
          ? "任务状态"
          : "当前阶段";
  const meterLabel =
    rawMeterLabel && (state === "running" || rawMeterLabel !== "进行中")
      ? rawMeterLabel
      : fallbackMeterLabel;
  const determinate = hasCurrent && hasTotal;
  const percentage =
    determinate && total > 0
      ? Math.min(100, Math.max(0, (current / total) * 100))
      : determinate
        ? 100
        : null;
  const countText =
    percentage === null
      ? taskProgressCountText(current, total, state)
      : `${Math.round(percentage)}%`;

  label.textContent = meterLabel;
  count.textContent = countText;
  track.classList.toggle("is-indeterminate", percentage === null);
  track.setAttribute("aria-valuemin", "0");
  track.setAttribute("aria-valuetext", `${meterLabel}，${countText}`);
  if (percentage === null) {
    fill.style.removeProperty("--task-progress-scale");
    track.removeAttribute("aria-valuenow");
    if (hasTotal) {
      track.setAttribute(
        "aria-valuemax",
        String(Math.max(0, total)),
      );
    } else {
      track.removeAttribute("aria-valuemax");
    }
    return;
  }

  fill.style.setProperty(
    "--task-progress-scale",
    String(percentage / 100),
  );
  track.setAttribute("aria-valuemax", "100");
  track.setAttribute("aria-valuenow", String(Math.round(percentage)));
}

function taskProgressDetail(progress, state = "running") {
  const stage = progress?.stage || {};
  const rawStageLabel = String(stage.label || "").trim();
  const stageLabel = compactTaskProgressLabel(rawStageLabel);
  const rawStageTitle =
    rawStageLabel.match(/^正在检查《(.+)》$/)?.[1] || "";
  const currentTitle = String(
    progress?.overall?.currentTitle ||
      stage.currentTitle ||
      rawStageTitle ||
      "",
  ).trim();
  const meaningfulStageLabel =
    stageLabel && stageLabel !== "进行中" ? stageLabel : "";
  const stageCurrent = progressNumber(stage.current);
  const stageTotal = progressNumber(stage.total);
  const overallLabel = String(progress?.overall?.label || "").trim();
  const checkingStage =
    state === "running" &&
    /^(?:正在检查更新|正在检查《.+》)$/.test(rawStageLabel);
  const checkingCurrent =
    overallLabel === "检查进度"
      ? stageCurrent
      : progressNumber(progress?.overall?.current);
  const checkingTotal =
    overallLabel === "检查进度"
      ? stageTotal
      : progressNumber(progress?.overall?.total);
  const checkingCount =
    checkingStage && (checkingCurrent !== null || checkingTotal !== null)
      ? `已检查 ${taskProgressCountText(
          checkingCurrent,
          checkingTotal,
          state,
        )}`
      : "";
  const stageCount =
    state === "running" &&
    (stageCurrent !== null || stageTotal !== null)
      ? taskProgressCountText(stageCurrent, stageTotal, state)
      : "";
  const stageLabelHasCount = /\d[\d,]*\s*\/\s*\d[\d,]*/.test(
    meaningfulStageLabel,
  );
  const appendTitle =
    currentTitle && !meaningfulStageLabel.includes(currentTitle);
  const useCheckingCount = checkingStage && checkingCount;
  const details = [
    useCheckingCount ? checkingCount : meaningfulStageLabel,
    !stageLabelHasCount && !useCheckingCount
      ? stageCount
      : "",
    appendTitle ? `《${currentTitle}》` : "",
  ].filter(Boolean);
  if (details.length) {
    return details.join(" · ");
  }
  if (state === "success") {
    return "任务已完成。";
  }
  if (state === "error") {
    return "任务已停止。";
  }
  return "";
}

function clearTaskProgressHideTimer(container) {
  const timer = taskProgressHideTimers.get(container);
  if (timer) {
    window.clearTimeout(timer);
    taskProgressHideTimers.delete(container);
  }
}

function scheduleTaskProgressHide(container) {
  if (taskProgressHideTimers.has(container)) {
    return;
  }
  const timer = window.setTimeout(() => {
    taskProgressHideTimers.delete(container);
    resetTaskProgress(container);
  }, TASK_PROGRESS_AUTO_HIDE_MS);
  taskProgressHideTimers.set(container, timer);
}

function renderTaskProgress(
  containers,
  progress,
  {
    state = "running",
    statusText = "",
    detail = "",
  } = {},
) {
  const statusLabels = {
    running: "进行中",
    success: "已完成",
    error: "失败",
  };
  for (const container of normalizedProgressContainers(containers)) {
    if (state === "running") {
      clearTaskProgressHideTimer(container);
    }
    container.hidden = false;
    container.dataset.state = state;
    container.setAttribute(
      "aria-busy",
      state === "running" ? "true" : "false",
    );
    const status = container.querySelector("[data-progress-status]");
    if (status) {
      status.textContent =
        statusText || statusLabels[state] || statusLabels.running;
    }
    setTaskProgressMeter(container, "overall", progress?.overall, state);
    const detailElement = container.querySelector(
      "[data-progress-detail]",
    );
    if (detailElement) {
      const progressDetail = taskProgressDetail(progress, state);
      const serverDetail = String(progress?.detail || "").trim();
      const baseDetail =
        state === "running"
          ? progressDetail ||
            serverDetail ||
            detail ||
            "任务正在后台执行，进度会自动更新。"
          : detail || serverDetail || progressDetail;
      detailElement.textContent = baseDetail;
    }
    if (state !== "running") {
      scheduleTaskProgressHide(container);
    }
  }
}

function resetTaskProgress(containers) {
  for (const container of normalizedProgressContainers(containers)) {
    clearTaskProgressHideTimer(container);
    container.hidden = true;
    container.removeAttribute("data-state");
    container.removeAttribute("aria-busy");
    const status = container.querySelector("[data-progress-status]");
    if (status) {
      status.textContent = "准备中";
    }
    const label = container.querySelector("[data-overall-label]");
    const count = container.querySelector("[data-overall-count]");
    const track = container.querySelector("[data-overall-track]");
    const fill = container.querySelector("[data-overall-fill]");
    if (label) {
      label.textContent = "总进度";
    }
    if (count) {
      count.textContent = "准备中";
    }
    if (track) {
      track.classList.add("is-indeterminate");
      track.removeAttribute("aria-valuemax");
      track.removeAttribute("aria-valuenow");
      track.removeAttribute("aria-valuetext");
    }
    if (fill) {
      fill.style.removeProperty("--task-progress-scale");
    }
    const detail = container.querySelector("[data-progress-detail]");
    if (detail) {
      detail.textContent = "正在准备任务。";
    }
  }
}

function clearOperationProgressPoll(state) {
  if (state?.timer !== null && state?.timer !== undefined) {
    window.clearTimeout(state.timer);
    state.timer = null;
  }
}

function stopOperationProgressTracking(keyOrState) {
  const state =
    typeof keyOrState === "string"
      ? appState.operationProgress[keyOrState]
      : keyOrState;
  if (!state) {
    return;
  }
  state.stopped = true;
  clearOperationProgressPoll(state);
}

function operationProgressJobIsCurrent(state, job) {
  if (!job) {
    return false;
  }
  if (job.status === "running") {
    return true;
  }
  return Boolean(state.jobId && job.id === state.jobId);
}

function scheduleOperationProgressPoll(state, delay) {
  if (state.stopped) {
    return;
  }
  clearOperationProgressPoll(state);
  state.timer = window.setTimeout(() => {
    state.timer = null;
    void pollOperationProgress(state);
  }, Math.max(0, delay));
}

async function pollOperationProgress(state) {
  if (state.stopped || state.polling) {
    return;
  }
  state.polling = true;
  try {
    const payload = await requestJson(state.statusPath, {
      method: "GET",
      timeoutMs: OPERATION_STATUS_TIMEOUT_MS,
    });
    if (state.stopped) {
      return;
    }
    const job = payload.job;
    if (job?.status === "running") {
      state.failures = 0;
      state.jobId = job.id || state.jobId;
    }
    if (job && operationProgressJobIsCurrent(state, job)) {
      state.lastProgress = job.progress || state.lastProgress;
      renderTaskProgress(state.containers, job.progress, {
        state:
          job.status === "error"
            ? "error"
            : job.status === "success"
              ? "success"
              : "running",
        statusText:
          job.status === "error"
            ? state.errorStatusText
            : job.status === "success"
              ? state.successStatusText
              : state.runningStatusText,
        detail:
          job.status === "running"
            ? state.runningDetail
            : job.message || "",
      });
      if (job.status === "success" || job.status === "error") {
        stopOperationProgressTracking(state);
        return;
      }
    }
    scheduleOperationProgressPoll(
      state,
      job?.status === "running"
        ? OPERATION_STATUS_POLL_INTERVAL_MS
        : OPERATION_STATUS_POLL_INTERVAL_MS,
    );
  } catch {
    if (state.stopped) {
      return;
    }
    state.failures += 1;
    renderTaskProgress(state.containers, state.lastProgress, {
      state: "running",
      statusText: state.runningStatusText,
      detail: "进度读取暂时失败，正在重试；任务仍在后台执行。",
    });
    scheduleOperationProgressPoll(
      state,
      Math.min(
        OPERATION_STATUS_MAX_BACKOFF_MS,
        OPERATION_STATUS_POLL_INTERVAL_MS *
          2 ** Math.min(state.failures, 3),
      ),
    );
  } finally {
    state.polling = false;
  }
}

async function operationProgressStatusJob(state) {
  try {
    const payload = await requestJson(state.statusPath, {
      method: "GET",
      timeoutMs: OPERATION_STATUS_TIMEOUT_MS,
    });
    return payload.job || null;
  } catch {
    return null;
  }
}

function completedTaskProgress(progress, label) {
  const overall = progress?.overall || {};
  const total = progressNumber(overall.total);
  return {
    overall: {
      ...overall,
      label:
        overall.label && overall.label !== "进行中"
          ? overall.label
          : "总进度",
      current: total !== null ? total : 1,
      total: total !== null ? total : 1,
    },
    stage: {
      label,
      current: 1,
      total: 1,
    },
  };
}

function startOperationProgressTracking({
  key,
  statusPath,
  containers,
  initialProgress,
  runningStatusText = "进行中",
  successStatusText = "已完成",
  errorStatusText = "失败",
  runningDetail = "",
}) {
  stopOperationProgressTracking(key);
  const state = {
    key,
    statusPath,
    containers: normalizedProgressContainers(containers),
    initialProgress,
    lastProgress: initialProgress,
    runningStatusText,
    successStatusText,
    errorStatusText,
    runningDetail,
    failures: 0,
    timer: null,
    polling: false,
    stopped: false,
    requestPending: true,
    jobId: "",
  };
  appState.operationProgress[key] = state;
  renderTaskProgress(state.containers, initialProgress, {
    state: "running",
    statusText: runningStatusText,
    detail: runningDetail,
  });
  scheduleOperationProgressPoll(state, 0);

  return {
    stop() {
      stopOperationProgressTracking(state);
    },
    async complete({ message = "", progress = null } = {}) {
      state.requestPending = false;
      state.stopped = true;
      clearOperationProgressPoll(state);
      const job = await operationProgressStatusJob(state);
      if (job && (job.status === "success" || job.status === "error")) {
        state.lastProgress = job.progress || state.lastProgress;
        renderTaskProgress(state.containers, job.progress, {
          state: job.status === "error" ? "error" : "success",
          statusText:
            job.status === "error"
              ? errorStatusText
              : successStatusText,
          detail: job.message || message,
        });
      } else {
        const finalProgress = completedTaskProgress(
          progress || state.lastProgress,
          "任务完成",
        );
        state.lastProgress = finalProgress;
        renderTaskProgress(state.containers, finalProgress, {
          state: "success",
          statusText: successStatusText,
          detail: message,
        });
      }
      stopOperationProgressTracking(state);
    },
    async fail(error) {
      state.requestPending = false;
      state.stopped = true;
      clearOperationProgressPoll(state);
      const job = await operationProgressStatusJob(state);
      if (job?.status === "error") {
        state.lastProgress = job.progress || state.lastProgress;
        renderTaskProgress(state.containers, job.progress, {
          state: "error",
          statusText: errorStatusText,
          detail: job.message || error?.message || "任务执行失败。",
        });
      } else {
        renderTaskProgress(state.containers, state.lastProgress, {
          state: "error",
          statusText: errorStatusText,
          detail: error?.message || "任务执行失败，请稍后重试。",
        });
      }
      stopOperationProgressTracking(state);
    },
  };
}

function setPageBusy(isBusy) {
  appState.loading = isBusy;
  elements.pageProgress.hidden = !isBusy;
  elements.checkAll.disabled =
    isBusy ||
    elements.checkAll.classList.contains("is-busy") ||
    !appState.dashboard?.subscriptions?.length;
}

function setFormFeedback(element, message = "", type = "error") {
  element.textContent = message;
  element.classList.toggle("is-visible", Boolean(message));
  element.classList.toggle("is-success", type === "success");
}

function setFieldError(input, hasError, message = "") {
  const field = input.closest(".field");
  field?.classList.toggle("has-error", hasError);
  input.setAttribute("aria-invalid", hasError ? "true" : "false");
  const feedback = field?.querySelector(
    "[data-template-field-error], [data-field-error], [data-notification-field-error]",
  );
  if (feedback) {
    feedback.textContent = hasError ? message : "";
    feedback.classList.toggle("is-visible", Boolean(hasError && message));
  }
}

function showToast(message, type = "success") {
  clearTimeout(appState.toastTimer);
  clearTimeout(appState.toastHideTimer);
  elements.toast.classList.remove("is-hiding", "is-refreshing");
  elements.toast.textContent = message;
  elements.toast.classList.toggle("toast--error", type === "error");
  elements.toast.hidden = false;
  void elements.toast.offsetWidth;
  elements.toast.classList.add("is-refreshing");
  appState.toastTimer = setTimeout(() => {
    elements.toast.classList.add("is-hiding");
    appState.toastHideTimer = setTimeout(() => {
      elements.toast.hidden = true;
      elements.toast.classList.remove("is-hiding", "is-refreshing");
    }, 160);
  }, 4200);
}

function setButtonBusy(button, busy, busyLabel = "处理中…") {
  if (!button) {
    return;
  }
  const label =
    button.querySelector("[data-button-label]") ||
    button.querySelector("span:last-child");
  if (busy) {
    if (!button.dataset.idleLabel) {
      button.dataset.idleLabel = label?.textContent || button.textContent.trim();
    }
    button.disabled = true;
    button.classList.add("is-busy");
    button.setAttribute("aria-busy", "true");
    if (label && label.textContent !== busyLabel) {
      label.textContent = busyLabel;
    } else if (!label && button.textContent.trim() !== busyLabel) {
      button.textContent = busyLabel;
    }
    return;
  }
  button.disabled = false;
  button.classList.remove("is-busy");
  button.removeAttribute("aria-busy");
  if (label && button.dataset.idleLabel) {
    label.textContent = button.dataset.idleLabel;
  }
  delete button.dataset.idleLabel;
}

function setCheckButtonBusy(button, busy, busyLabel = "检查中…") {
  if (!button) {
    return Promise.resolve();
  }
  clearTimeout(button.checkBusyTimer);
  button.checkBusyTimer = null;
  if (busy) {
    if (!button.dataset.checkBusyStartedAt) {
      button.dataset.checkBusyStartedAt = String(performance.now());
    }
    setButtonBusy(button, true, busyLabel);
    return Promise.resolve();
  }

  const startedAt = Number(button.dataset.checkBusyStartedAt);
  const elapsed = Number.isFinite(startedAt)
    ? performance.now() - startedAt
    : CHECK_SPIN_DURATION_MS;
  const remaining = Math.max(0, CHECK_SPIN_DURATION_MS - elapsed);
  return new Promise((resolve) => {
    const finish = () => {
      button.checkBusyTimer = null;
      delete button.dataset.checkBusyStartedAt;
      setButtonBusy(button, false);
      if (button === elements.checkAll) {
        button.disabled =
          appState.loading || !appState.dashboard?.subscriptions?.length;
      }
      resolve();
    };

    if (remaining > 0) {
      button.checkBusyTimer = window.setTimeout(finish, remaining);
    } else {
      finish();
    }
  });
}

function normalizeSeriesSearchQuery(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim();
}

function isDirectSeriesInput(value) {
  const text = String(value || "").trim();
  return (
    /^\d{8,25}$/.test(text) ||
    /(?:https?:\/\/|(?:novelquickapp|hongguoduanju)\.com\/)/i.test(text)
  );
}

function candidateStatusLabel(status) {
  if (status === "completed") {
    return "本季已完结";
  }
  if (status === "updating") {
    return "本季更新中";
  }
  return "本季状态未知";
}

function currentSeriesSearchSelection() {
  const selected = appState.seriesSearch.selected;
  if (
    !selected ||
    normalizeSeriesSearchQuery(elements.shareInput.value) !==
      normalizeSeriesSearchQuery(selected.title)
  ) {
    return null;
  }
  return selected;
}

function updateSeriesSearchClear() {
  elements.shareInputClear.hidden = !elements.shareInput.value;
}

function updateAddButtonMode() {
  const search = appState.seriesSearch;
  if (search.loading) {
    return;
  }
  const input = elements.shareInput.value.trim();
  const addMode =
    Boolean(currentSeriesSearchSelection()) || isDirectSeriesInput(input);
  const label = elements.addSubmit.querySelector("span:last-child");
  const use = elements.addSubmit.querySelector("use");
  if (label) {
    label.textContent = addMode ? "加入追更" : "搜索短剧";
  }
  if (use) {
    use.setAttribute("href", addMode ? "#icon-plus" : "#icon-search");
  }
  delete elements.addSubmit.dataset.idleLabel;
}

function setSeriesSearchExpanded(expanded) {
  const search = appState.seriesSearch;
  search.open = Boolean(expanded);
  elements.seriesSearchPanel.hidden = !expanded;
  elements.shareInput.setAttribute("aria-expanded", String(Boolean(expanded)));
  if (!expanded) {
    elements.shareInput.removeAttribute("aria-activedescendant");
  }
}

function setSeriesSearchActive(index) {
  const search = appState.seriesSearch;
  const options = [
    ...elements.seriesSearchList.querySelectorAll("[role='option']"),
  ];
  if (!options.length) {
    search.activeIndex = -1;
    elements.shareInput.removeAttribute("aria-activedescendant");
    return;
  }
  const requestedIndex = Number(index);
  const nextIndex = Number.isFinite(requestedIndex)
    ? Math.max(0, Math.min(requestedIndex, options.length - 1))
    : 0;
  search.activeIndex = nextIndex;
  options.forEach((option, optionIndex) => {
    const active = optionIndex === nextIndex;
    option.dataset.active = active ? "true" : "false";
    option.setAttribute("aria-selected", String(active));
  });
  elements.shareInput.setAttribute(
    "aria-activedescendant",
    options[nextIndex].id,
  );
}

function hideSeriesSearchPanel() {
  setSeriesSearchExpanded(false);
}

function renderSeriesSearchResults(status, results = []) {
  const search = appState.seriesSearch;
  elements.seriesSearchStatus.textContent = status;
  elements.seriesSearchList.replaceChildren();
  if (!results.length) {
    elements.seriesSearchList.hidden = true;
    search.activeIndex = -1;
    setSeriesSearchExpanded(true);
    return;
  }

  const markup = results
    .map((candidate, index) => {
      const coverUrl = safeHttpsUrl(candidate.coverUrl);
      const coverSrc = coverImageUrl(coverUrl, candidate.seriesId);
      const cover = coverSrc
        ? `<img class="series-search-option__cover" src="${escapeHtml(
            coverSrc,
          )}" ${coverImageAttributes(
            coverUrl,
            candidate.seriesId,
          )} alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">`
        : "";
      const coverFallback = `<span class="series-search-option__placeholder" data-cover-fallback ${
        coverSrc ? "hidden" : ""
      } aria-hidden="true">${icon(
            "play",
          )}</span>`;
      const episodeCount = Number(candidate.episodeCount) || 0;
      const meta = [
        episodeCount > 0 ? `${episodeCount} 集` : "集数未知",
        candidateStatusLabel(candidate.status),
      ].join(" · ");
      return `
        <li
          class="series-search-option"
          id="series-search-option-${index}"
          role="option"
          aria-selected="false"
          data-active="false"
          data-series-search-index="${index}"
          title="${escapeHtml(candidate.title)}"
        >
          ${cover}${coverFallback}
          <span class="series-search-option__body">
            <span class="series-search-option__title">${escapeHtml(
              candidate.title,
            )}</span>
            <span class="series-search-option__meta">${escapeHtml(meta)}</span>
          </span>
          <span class="series-search-option__action" aria-hidden="true">选择</span>
        </li>
      `;
    })
    .join("");
  elements.seriesSearchList.innerHTML = markup;
  elements.seriesSearchList.hidden = false;
  setSeriesSearchExpanded(true);

  const selectedIndex = results.findIndex(
    (candidate) => candidate.seriesId === search.selected?.seriesId,
  );
  setSeriesSearchActive(selectedIndex >= 0 ? selectedIndex : 0);
}

function cancelSeriesSearchRequest() {
  const search = appState.seriesSearch;
  clearTimeout(search.timer);
  search.timer = null;
  search.requestId += 1;
  search.controller?.abort();
  search.controller = null;
  if (search.loading) {
    search.loading = false;
    setButtonBusy(elements.addSubmit, false);
    updateAddButtonMode();
  }
  elements.shareInput.removeAttribute("aria-busy");
}

function resetSeriesSearch({ clearInput = false } = {}) {
  cancelSeriesSearchRequest();
  const search = appState.seriesSearch;
  search.activeIndex = -1;
  search.lastQuery = "";
  search.results = [];
  search.selected = null;
  elements.seriesSearchStatus.textContent = "";
  elements.seriesSearchList.replaceChildren();
  elements.seriesSearchList.hidden = true;
  hideSeriesSearchPanel();
  if (clearInput) {
    elements.shareInput.value = "";
  }
  updateSeriesSearchClear();
  setFieldError(elements.shareInput, false);
  setFormFeedback(elements.shareFeedback);
  updateAddButtonMode();
}

async function searchSeriesByName(query, { explicit = false } = {}) {
  const search = appState.seriesSearch;
  const normalizedQuery = normalizeSeriesSearchQuery(query);
  if (!normalizedQuery || isDirectSeriesInput(normalizedQuery)) {
    hideSeriesSearchPanel();
    updateAddButtonMode();
    return [];
  }
  if ([...normalizedQuery].length > SERIES_SEARCH_MAX_QUERY_LENGTH) {
    hideSeriesSearchPanel();
    setFieldError(elements.shareInput, true);
    setFormFeedback(
      elements.shareFeedback,
      `剧名请控制在 ${SERIES_SEARCH_MAX_QUERY_LENGTH} 个字以内，或粘贴分享链接。`,
    );
    return [];
  }

  clearTimeout(search.timer);
  search.timer = null;
  search.controller?.abort();
  const controller = new AbortController();
  search.controller = controller;
  const requestId = ++search.requestId;
  search.loading = true;
  search.lastQuery = normalizedQuery;
  search.results = [];
  search.selected = null;
  elements.shareInput.setAttribute("aria-busy", "true");
  setFieldError(elements.shareInput, false);
  setFormFeedback(elements.shareFeedback);
  setButtonBusy(elements.addSubmit, true, "搜索中…");
  renderSeriesSearchResults(`正在搜索《${normalizedQuery}》…`);

  try {
    const payload = await requestJson(
      `/api/series/search?query=${encodeURIComponent(normalizedQuery)}`,
      { method: "GET", signal: controller.signal },
    );
    if (
      requestId !== search.requestId ||
      elements.shareInput.value.trim() !== query.trim()
    ) {
      return [];
    }
    const results = Array.isArray(payload.results) ? payload.results : [];
    search.results = results;
    if (!results.length) {
      renderSeriesSearchResults(
        `没有找到《${normalizedQuery}》的官方结果，请换个名称再试。`,
      );
      if (explicit) {
        elements.shareInput.focus();
      }
      return [];
    }
    if (results.length === 1) {
      renderSeriesSearchResults(
        `找到《${results[0].title}》，已自动选中。`,
        results,
      );
      selectSeriesCandidate(0);
      return results;
    }
    renderSeriesSearchResults(
      `找到 ${results.length} 个官方结果，请选择要追更的剧集。`,
      results,
    );
    if (explicit) {
      elements.shareInput.focus();
    }
    return results;
  } catch (error) {
    if (requestId !== search.requestId || error?.name === "AbortError") {
      return [];
    }
    search.results = [];
    setFieldError(elements.shareInput, true);
    setFormFeedback(elements.shareFeedback, error.message);
    renderSeriesSearchResults("搜索失败，请稍后重试。");
    if (explicit) {
      elements.shareInput.focus();
    }
    return [];
  } finally {
    if (requestId === search.requestId) {
      if (search.controller === controller) {
        search.controller = null;
      }
      search.loading = false;
      elements.shareInput.removeAttribute("aria-busy");
      setButtonBusy(elements.addSubmit, false);
      updateAddButtonMode();
    }
  }
}

function selectSeriesCandidate(index) {
  const search = appState.seriesSearch;
  const candidateIndex = Number(index);
  const candidate = Number.isInteger(candidateIndex)
    ? search.results[candidateIndex]
    : null;
  if (!candidate) {
    return;
  }
  search.selected = candidate;
  search.activeIndex = candidateIndex;
  elements.shareInput.value = candidate.title;
  updateSeriesSearchClear();
  setFieldError(elements.shareInput, false);
  setFormFeedback(
    elements.shareFeedback,
    `已选择《${candidate.title}》，按回车加入追更。`,
    "success",
  );
  hideSeriesSearchPanel();
  updateAddButtonMode();
  elements.shareInput.focus({ preventScroll: true });
}

function focusSubscriptionAction(subscriptionId, action) {
  const row = [...elements.subscriptionList.querySelectorAll(
    "[data-subscription-id]",
  )].find((item) => item.dataset.subscriptionId === subscriptionId);
  const button = row?.querySelector(`[data-action="${action}"]`);
  button?.focus({ preventScroll: true });
  if (button) {
    button.classList.add("is-state-changed");
    window.setTimeout(() => {
      button.classList.remove("is-state-changed");
    }, 420);
  }
}

function updateWatchedButtonInPlace(subscriptionId, subscription) {
  const row = [...elements.subscriptionList.querySelectorAll(
    "[data-subscription-id]",
  )].find((item) => item.dataset.subscriptionId === subscriptionId);
  const button = row?.querySelector('[data-action="watched"]');
  if (!button) {
    return false;
  }
  button.outerHTML = updateStatusMarkup(subscription);
  focusSubscriptionAction(subscriptionId, "watched");
  return true;
}

function renderCover(coverUrl, title, seriesId = "", index = 6) {
  const safeCover = safeHttpsUrl(coverUrl);
  const coverSrc = coverImageUrl(safeCover, seriesId);
  if (coverSrc) {
    return `
      <div class="cover" data-cover-container>
        <img src="${escapeHtml(coverSrc)}" ${coverImageAttributes(
          safeCover,
          seriesId,
        )} alt="${escapeHtml(
          title,
        )}封面" width="78" height="104" ${window.DramaCover?.priority?.(index) || 'loading="lazy"'} decoding="async" referrerpolicy="no-referrer">
        <div class="cover-placeholder" data-cover-fallback hidden>
          ${icon("tv")}
          <span class="sr-only">${escapeHtml(title)}没有封面</span>
        </div>
      </div>
    `;
  }
  return `
    <div class="cover">
      <div class="cover-placeholder">
        ${icon("tv")}
        <span class="sr-only">${escapeHtml(title)}没有封面</span>
      </div>
    </div>
  `;
}

function seasonTimeMarkup(label, value, emptyLabel = "时间未知") {
  const date = value ? new Date(value) : null;
  const valid = date && !Number.isNaN(date.getTime());
  return `
    <span class="season-time">
      <span class="season-time__label">${escapeHtml(label)}</span>
      ${
        valid
          ? `<time datetime="${escapeHtml(
              date.toISOString(),
            )}">${escapeHtml(formatDateTime(date))}</time>`
          : `<span>${escapeHtml(emptyLabel)}</span>`
      }
    </span>
  `;
}

function renderSeasonTimes(season) {
  return `
    <div class="season-times">
      ${seasonTimeMarkup("季上线", season?.firstVisibleTime)}
      ${seasonTimeMarkup(
        "检测到更新",
        season?.lastEpisodeChangedAt,
        "暂无记录",
      )}
    </div>
  `;
}

function latestSubscriptionUpdate(subscription) {
  return (subscription?.seasons || [])
    .flatMap((season) => [
      {
        value: season.lastEpisodeChangedAt,
        timestamp: Date.parse(season.lastEpisodeChangedAt || ""),
      },
      {
        value: season.firstVisibleTime,
        timestamp: Date.parse(season.firstVisibleTime || ""),
      },
    ])
    .filter(({ value, timestamp }) => value && Number.isFinite(timestamp))
    .sort((left, right) => right.timestamp - left.timestamp)[0] || null;
}

function renderLatestSubscriptionUpdate(subscription) {
  const latest = latestSubscriptionUpdate(subscription);
  return `
    <span class="subscription-row__latest-update">
      ${icon("clock")}
      <span>最新更新</span>
      ${
        latest
          ? `<time datetime="${escapeHtml(
              new Date(latest.timestamp).toISOString(),
            )}">${escapeHtml(formatDateTime(latest.value))}</time>`
          : "<span>暂无记录</span>"
      }
    </span>
  `;
}

function sortSubscriptionsByLatestUpdate(subscriptions) {
  return [...subscriptions].sort((left, right) => {
    const order = library.compare(left, right);
    if (order) return order;
    const leftLatest = latestSubscriptionUpdate(left);
    const rightLatest = latestSubscriptionUpdate(right);
    return (
      (rightLatest?.timestamp || 0) - (leftLatest?.timestamp || 0) ||
      String(subscriptionDisplayTitle(left)).localeCompare(
        subscriptionDisplayTitle(right),
        "zh-CN",
      )
    );
  });
}

function datePartsInAppTimeZone(value) {
  if (value === null || value === undefined || value === "") {
    return null;
  }
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) {
    return null;
  }
  return Object.fromEntries(
    new Intl.DateTimeFormat("zh-CN", {
      timeZone: APP_TIME_ZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
      .formatToParts(date)
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, part.value]),
  );
}

function subscriptionUpdateGroup(subscription, now = new Date()) {
  const latest = latestSubscriptionUpdate(subscription);
  const parts = datePartsInAppTimeZone(
    latest ? new Date(latest.timestamp) : null,
  );
  if (!parts) {
    return {
      key: "unknown",
      label: "时间未知",
    };
  }

  const key = `${parts.year}-${parts.month}-${parts.day}`;
  const todayParts = datePartsInAppTimeZone(now);
  const yesterdayParts = datePartsInAppTimeZone(
    new Date(now.getTime() - 24 * 60 * 60 * 1000),
  );
  const todayKey = `${todayParts.year}-${todayParts.month}-${todayParts.day}`;
  const yesterdayKey = `${yesterdayParts.year}-${yesterdayParts.month}-${yesterdayParts.day}`;
  if (key === todayKey) {
    return { key, label: "今天" };
  }
  if (key === yesterdayKey) {
    return { key, label: "昨天" };
  }
  return {
    key,
    label:
      parts.year === todayParts.year
        ? `${Number(parts.month)}月${Number(parts.day)}日`
        : `${parts.year}年${Number(parts.month)}月${Number(parts.day)}日`,
  };
}

function groupSubscriptionsByLatestUpdate(subscriptions) {
  const groups = [];
  const groupsByKey = new Map();
  for (const subscription of sortSubscriptionsByLatestUpdate(subscriptions)) {
    const group = library.group(subscription) || subscriptionUpdateGroup(subscription);
    let entry = groupsByKey.get(group.key);
    if (!entry) {
      entry = {
        ...group,
        subscriptions: [],
      };
      groupsByKey.set(group.key, entry);
      groups.push(entry);
    }
    entry.subscriptions.push(subscription);
  }
  return groups;
}

function renderSubscriptionGroups(
  subscriptions,
  { shownCount = subscriptions.length, totalCount = subscriptions.length } = {},
) {
  let coverIndex = 0;
  const groupsMarkup = groupSubscriptionsByLatestUpdate(subscriptions)
    .map((group, index) => {
      const headingId = `subscription-group-${index}`;
      return `
        <section class="subscription-group" aria-labelledby="${headingId}">
          <h3 class="subscription-group__heading" id="${headingId}">
            <span>${escapeHtml(group.label)}</span>
            <span class="subscription-group__count">${group.subscriptions.length} 部</span>
          </h3>
          <div class="subscription-group__items">
            ${group.subscriptions.map(s => renderSubscription(s, coverIndex++)).join("")}
          </div>
        </section>
      `;
    })
    .join("");
  const remainingCount = Math.max(0, totalCount - shownCount);
  if (!remainingCount) {
    return groupsMarkup;
  }
  const nextBatchSize = Math.min(
    SUBSCRIPTION_LOAD_MORE_SIZE,
    remainingCount,
  );
  return `
    ${groupsMarkup}
    <div class="subscription-load-more" data-subscription-load-more>
      <button
        class="button button--secondary subscription-load-more__button"
        type="button"
        data-action="load-more"
        aria-label="继续加载 ${nextBatchSize} 部短剧，剩余 ${remainingCount} 部"
      >
        <span>继续加载 ${nextBatchSize} 部</span>
        ${icon("chevron-down")}
      </button>
      <p class="subscription-load-more__meta">
        已显示 ${shownCount} / ${totalCount} 部
      </p>
    </div>
  `;
}

function seasonDetailUrl(season) {
  const storedUrl = safeHttpsUrl(season?.detailUrl);
  if (storedUrl) {
    return storedUrl;
  }
  const seriesId = String(season?.seriesId || "").trim();
  return /^\d{8,25}$/.test(seriesId)
    ? `https://hongguoduanju.com/detail?series_id=${encodeURIComponent(
        seriesId,
      )}`
    : "";
}

function renderSeasonItem(season) {
  const detailUrl = seasonDetailUrl(season);
  const progressTone = ["completed", "inactive", "unknown"].includes(
    season?.status,
  )
    ? season.status
    : "updating";
  const content = `
    <span class="season-item__title">
      <span class="season-item__name">${escapeHtml(season.title)}</span>
      ${detailUrl ? icon("external") : ""}
      <span class="status status--${escapeHtml(
        progressTone,
      )} season-item__progress">${escapeHtml(
        seasonProgressLabel(season),
      )}</span>
    </span>
    <span class="season-item__meta">
      ${escapeHtml(seasonSourceMeta(season))}
    </span>
    ${renderSeasonTimes(season)}
    ${seasonUpdateRuleMarkup(season)}
    ${
      season.lastError
        ? `<span class="season-item__error">${escapeHtml(
            season.lastError,
          )}</span>`
        : ""
    }
  `;
  if (!detailUrl) {
    return `<div class="season-item">${content}</div>`;
  }
  const linkLabel = `打开《${season.title}》官方详情`;
  return `
    <a
      class="season-item season-item--link"
      href="${escapeHtml(detailUrl)}"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="${escapeHtml(linkLabel)}"
      title="${escapeHtml(linkLabel)}"
    >
      ${content}
    </a>
  `;
}

function renderSeasonDetails(seasons, latestSeason) {
  const otherSeasons = seasons.filter(
    (season) => season.seriesId !== latestSeason.seriesId,
  );
  if (!otherSeasons.length) {
    return "";
  }

  return `
    <details class="season-details">
      <summary>查看其余 ${otherSeasons.length} 个已确认季</summary>
      <div class="season-list">
        ${otherSeasons.map(renderSeasonItem).join("")}
      </div>
    </details>
  `;
}

function upcomingSeasonLabel(season) {
  const title = String(season?.title || "").trim();
  if (title) {
    return title;
  }
  const seasonIndex = Number(season?.seasonIndex);
  return Number.isInteger(seasonIndex) && seasonIndex > 0
    ? `第${seasonIndex}季`
    : "最新季";
}

function upcomingSeasonScheduleLabel(season) {
  let scheduleLabel = String(season?.scheduleText || "").trim();

  if (!scheduleLabel && season?.schedulePublishAt) {
    const date = new Date(season.schedulePublishAt);
    if (!Number.isNaN(date.getTime())) {
      const parts = Object.fromEntries(
        new Intl.DateTimeFormat("zh-CN", {
          timeZone: APP_TIME_ZONE,
          month: "numeric",
          day: "numeric",
        })
          .formatToParts(date)
          .filter((part) => part.type !== "literal")
          .map((part) => [part.type, part.value]),
      );
      scheduleLabel = `预计${Number(parts.month)}月${Number(parts.day)}日上线`;
    }
  }

  const scheduleDateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(
    String(season?.scheduleDateKey || ""),
  );
  if (!scheduleLabel && scheduleDateMatch) {
    scheduleLabel = `预计${Number(scheduleDateMatch[2])}月${Number(
      scheduleDateMatch[3],
    )}日上线`;
  }

  return scheduleLabel || "已确认，等待上线日期";
}

function upcomingSeasonInfos(subscription) {
  const discovery =
    subscription?.discovery && typeof subscription.discovery === "object"
      ? subscription.discovery
      : {};
  const seasons = Array.isArray(discovery.unpublishedSeasons)
    ? discovery.unpublishedSeasons
    : [];
  const infos = [];
  for (const season of seasons) {
    if (!season || typeof season !== "object") {
      continue;
    }
    const seasonIndex = Number(season.seasonIndex);
    infos.push({
      seasonLabel: upcomingSeasonLabel(season),
      scheduleLabel: upcomingSeasonScheduleLabel(season),
      seasonIndex:
        Number.isInteger(seasonIndex) && seasonIndex > 0
          ? seasonIndex
          : Number.MAX_SAFE_INTEGER,
    });
  }

  const unpublishedSeasonCount = Math.max(
    Number(discovery.unpublishedSeasonCount) || 0,
    Array.isArray(discovery.unpublishedSeriesIds)
      ? discovery.unpublishedSeriesIds.length
      : 0,
    seasons.length,
  );
  if (!infos.length) {
    return unpublishedSeasonCount
      ? [
          {
            seasonLabel: "最新季",
            scheduleLabel: "已确认，等待上线日期",
          },
        ]
      : [];
  }

  return infos
    .sort((left, right) => left.seasonIndex - right.seasonIndex)
    .map(({ seasonLabel, scheduleLabel }) => ({
      seasonLabel,
      scheduleLabel,
    }));
}

function subscriptionSeasonContexts(subscription, latestSeason) {
  const upcomingSeasons = upcomingSeasonInfos(subscription);
  if (upcomingSeasons.length) {
    return upcomingSeasons.map((upcomingSeason) => ({
      kind: "upcoming",
      iconName: "calendar-clock",
      text: `${upcomingSeason.seasonLabel} · ${upcomingSeason.scheduleLabel}`,
    }));
  }

  const updateRule = seasonUpdateRule(latestSeason);
  if (!updateRule) {
    return [];
  }
  return [
    {
      kind: "rule",
      iconName: "update-list",
      text: `更新规则 · ${updateRule}`,
    },
  ];
}

function renderSubscription(subscription, index) {
  const displayTitle = subscriptionDisplayTitle(subscription);
  const latestSeason =
    subscription.seasons.find(
      (season) => season.seriesId === subscription.latestSeasonId,
    ) || subscription.seasons[0];
  const seasonContexts = subscriptionSeasonContexts(
    subscription,
    latestSeason,
  );
  const latestSeasonUrl = safeHttpsUrl(latestSeason?.detailUrl);
  const latestSeasonTitleMarkup = latestSeason
    ? latestSeasonUrl
      ? `<a class="latest-season__title" href="${escapeHtml(
          latestSeasonUrl,
        )}" target="_blank" rel="noopener noreferrer">${escapeHtml(
          latestSeason.title,
        )}${icon("external")}</a>`
      : `<span class="latest-season__title">${escapeHtml(
          latestSeason.title,
        )}</span>`
    : "";
  const statusReason = String(subscription.seriesStatusReason || "").trim();
  const showSubscriptionError =
    subscription.lastError &&
    subscription.lastError.trim() !== statusReason;
  const detailsId = `subscription-details-${subscription.id}`;
  const isExpanded = appState.expandedSubscriptionIds.has(subscription.id);
  const toggleLabel = `${isExpanded ? "收起" : "展开"}《${displayTitle}》详情`;

  return `
    <article class="subscription-row" data-subscription-id="${escapeHtml(
      subscription.id,
    )}">
      ${renderCover(
        latestSeason?.coverUrl || subscription.coverUrl,
        displayTitle,
        latestSeason?.seriesId,
        index,
      )}
      <div class="subscription-row__summary">
        <div class="subscription-row__header">
          <h3 class="subscription-row__title">
            <button
              class="subscription-row__toggle"
              type="button"
              data-action="toggle-details"
              aria-expanded="${isExpanded}"
              aria-controls="${escapeHtml(detailsId)}"
              aria-label="${escapeHtml(toggleLabel)}"
              title="${escapeHtml(toggleLabel)}"
            >
              <span>${escapeHtml(displayTitle)}</span>
              ${icon("chevron-down")}
            </button>
          </h3>
          ${renderLatestSubscriptionUpdate(subscription)}
          ${
            seasonContexts.length
              ? `
                <div class="subscription-row__contexts">
                  ${seasonContexts
                    .map(
                      (seasonContext) => `
                        <span class="subscription-row__context subscription-row__context--${escapeHtml(
                          seasonContext.kind,
                        )}">
                          ${icon(seasonContext.iconName)}
                          <span>${escapeHtml(seasonContext.text)}</span>
                        </span>
                      `,
                    )
                    .join("")}
                </div>
              `
              : ""
          }
          ${
            latestSeason
              ? `
                <span class="subscription-row__season">
                  <span class="subscription-row__season-label">最新季</span>
                  ${latestSeasonTitleMarkup}
                  <span class="subscription-row__episode-count">${escapeHtml(
                    seasonProgressLabel(latestSeason),
                  )}</span>
                </span>
              `
              : ""
          }
          ${library.row(subscription)}
        </div>
        <div class="status-group">
          ${statusMarkup(subscription.seriesStatus)}
          <span class="status status--count">${subscription.seasonCount} 季已确认</span>
        </div>
        <div class="subscription-row__actions">
          ${reminderToggleMarkup(subscription)}
          ${updateStatusMarkup(subscription)}
        </div>
      </div>
      <div
        class="subscription-row__details"
        id="${escapeHtml(detailsId)}"
        ${isExpanded ? "" : "hidden"}
      >
        ${
          latestSeason
            ? `
              <div class="latest-season">
                <span class="latest-season__label">最近季</span>
                ${latestSeasonTitleMarkup}
                <span class="latest-season__meta">${escapeHtml(
                  seasonProgressMeta(latestSeason),
                )}</span>
                ${renderSeasonTimes(latestSeason)}
              </div>
              ${seasonUpdateRuleMarkup(latestSeason)}
            `
            : ""
        }
        ${
          statusReason
            ? `<p class="series-status-reason">${escapeHtml(
                statusReason,
              )}</p>`
            : ""
        }
        ${
          latestSeason
            ? renderSeasonDetails(subscription.seasons, latestSeason)
            : ""
        }
        ${
          showSubscriptionError
            ? `<p class="subscription-error">${icon(
                "alert",
              )}<span>${escapeHtml(subscription.lastError)}</span></p>`
            : ""
        }
        <div class="subscription-meta">
          <span>${icon("clock")} ${escapeHtml(
            formatRelativeTime(subscription.lastCheckedAt),
          )}检查</span>
        </div>
        <div class="subscription-actions">
          <button class="text-button" type="button" data-action="check">
            ${icon("refresh")}<span>立即检查</span>
          </button>
          <button class="text-button" type="button" data-action="add-season">
            ${icon("list-plus")}<span>追加同系列季</span>
          </button>
          <button class="text-button" type="button" data-edit-series="${escapeHtml(subscription.id)}">
            ${icon("settings")}<span>追更设置</span>
          </button>
          <button
            class="text-button subscription-status-button"
            type="button"
            data-action="status"
            aria-label="切换《${escapeHtml(displayTitle)}》的系列状态"
            title="切换系列状态"
          >
            ${icon("activity")}<span>切换状态</span>
          </button>
          <button
            class="text-button subscription-tracking-button"
            type="button"
            data-action="tracking"
            aria-label="${
              subscription.trackingPaused
                ? `恢复追更《${escapeHtml(displayTitle)}》`
                : `停止追更《${escapeHtml(displayTitle)}》`
            }"
            title="${subscription.trackingPaused ? "恢复追更" : "停止追更"}"
          >
            ${icon(subscription.trackingPaused ? "play" : "pause")}
            <span>${subscription.trackingPaused ? "恢复追更" : "停止追更"}</span>
          </button>
          <button
            class="text-button text-button--danger subscription-delete-button"
            type="button"
            data-action="delete"
            aria-label="删除《${escapeHtml(displayTitle)}》"
            title="删除追更"
          >
            ${icon("trash")}<span>删除</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderEmptyState() {
  elements.subscriptionList.innerHTML = `
    <div class="empty-state">
      <span class="empty-state__icon">${icon("inbox")}</span>
      <h3>还没有追更条目</h3>
      <p>在上方粘贴一条红果分享链接，首次添加只会记录当前集数，不会立即提醒。</p>
    </div>
  `;
}

function renderWatchlistSearchEmptyState({ searching = true, updateOnly = false } = {}) {
  const title =
    searching && updateOnly
      ? "没有找到既匹配又有更新的短剧"
      : updateOnly
        ? "没有处于有更新状态的短剧"
        : "没有找到匹配的短剧";
  const description =
    searching && updateOnly
      ? "可以清除搜索查看全部有更新的系列，或显示全部追更。"
      : updateOnly
        ? "更新状态可能已经变化，可以显示全部追更。"
        : "可以尝试更短的剧名、全拼或拼音首字母。";
  const actions = [
    searching
      ? `
        <button
          class="button button--secondary"
          type="button"
          data-action="clear-watchlist-search"
        >
          清除搜索
        </button>
      `
      : "",
    updateOnly
      ? `
        <button
          class="button button--secondary"
          type="button"
          data-action="clear-watchlist-update-filter"
        >
          显示全部追更
        </button>
      `
      : "",
  ].join("");

  elements.subscriptionList.innerHTML = `
    <div class="empty-state empty-state--search">
      <span class="empty-state__icon">${icon(
        updateOnly ? "filter" : "search",
      )}</span>
      <h3>${title}</h3>
      <p>${description}</p>
      ${actions ? `<div class="empty-state__actions">${actions}</div>` : ""}
    </div>
  `;
}

function eventIcon(type) {
  if (type === "episode" || type === "season") {
    return "bell";
  }
  if (type === "completed") {
    return "check";
  }
  if (type === "error") {
    return "alert";
  }
  return "clock";
}

function eventDeliveryLabel(event, settings) {
  if (event.notified) {
    return "已通知";
  }
  if (event.notificationDueAt) {
    if (!hasEnabledNotifications(settings)) {
      return "待汇总，配置通知后发送";
    }
    return `${
      event.notificationError ? "等待重试" : "待汇总"
    }：${formatDate(event.notificationDueAt)}`;
  }
  return hasEnabledNotifications(settings) ? "通知未送达" : "未配置通知";
}

function renderEvents(events) {
  const displayedEvents = events.slice(0, MAX_RECENT_EVENTS);
  const displayedEventCount = displayedEvents.length;
  elements.eventCount.textContent = String(displayedEventCount);
  elements.eventCount.hidden = displayedEventCount === 0;
  elements.openEvents.setAttribute(
    "aria-label",
    displayedEventCount
      ? `最近动态，共 ${displayedEventCount} 条`
      : "最近动态，暂无记录",
  );
  if (!events.length) {
    elements.eventList.innerHTML =
      '<p class="muted-copy">还没有动态。更新、完结和检查异常会显示在这里。</p>';
    return;
  }

  elements.eventList.innerHTML = displayedEvents
    .map(
      (event) => `
        <article class="event-item event-item--${escapeHtml(event.type)}">
          <span class="event-item__icon">${icon(eventIcon(event.type))}</span>
          <div>
            <p class="event-item__message">${escapeHtml(event.message)}</p>
            <div class="event-item__meta">
              <time datetime="${escapeHtml(event.createdAt)}">${escapeHtml(
                formatRelativeTime(event.createdAt),
              )}</time>
              ${
                event.type !== "baseline" && event.type !== "error"
                  ? `<span>${escapeHtml(
                      eventDeliveryLabel(
                        event,
                        appState.dashboard?.settings,
                      ),
                    )}</span>`
                  : ""
              }
              ${
                event.notificationError
                  ? `<span class="event-warning">${escapeHtml(
                      event.notificationError,
                    )}</span>`
                  : ""
              }
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function observeStatusGlowButtons() {
  const buttons = [
    ...elements.subscriptionList.querySelectorAll(
      ".status-toggle.status--unread, .reminder-toggle.is-active",
    ),
    ...(elements.watchlistUpdateFilter.classList.contains("has-updates")
      ? [elements.watchlistUpdateFilter]
      : []),
  ];
  appState.statusGlowObserver?.disconnect();
  if (!buttons.length) {
    return;
  }
  if (typeof IntersectionObserver !== "function") {
    buttons.forEach((button) => button.classList.add("is-glow-visible"));
    return;
  }
  appState.statusGlowObserver ||= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        entry.target.classList.toggle(
          "is-glow-visible",
          entry.isIntersecting,
        );
      }
    },
    { threshold: 0.2 },
  );
  buttons.forEach((button) => appState.statusGlowObserver.observe(button));
}

function observeSubscriptionLoadMore() {
  appState.subscriptionLoadObserver?.disconnect();
  const trigger = elements.subscriptionList.querySelector(
    "[data-subscription-load-more]",
  );
  if (!trigger || typeof IntersectionObserver !== "function") {
    return;
  }
  appState.subscriptionLoadObserver ||= new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        loadMoreSubscriptions();
      }
    },
    { rootMargin: "0px 0px 320px 0px" },
  );
  appState.subscriptionLoadObserver.observe(trigger);
}

function loadMoreSubscriptions() {
  if (
    appState.subscriptionRenderLimit >= appState.subscriptionVisibleCount
  ) {
    return;
  }
  appState.subscriptionRenderLimit = Math.min(
    appState.subscriptionRenderLimit + SUBSCRIPTION_LOAD_MORE_SIZE,
    appState.subscriptionVisibleCount,
  );
  renderDashboard();
}

function setAnimatedText(element, value) {
  const nextValue = String(value);
  if (!element || element.textContent === nextValue) {
    return;
  }
  clearTimeout(element.motionTimer);
  element.textContent = nextValue;
  element.classList.remove("is-value-changing");
  void element.offsetWidth;
  element.classList.add("is-value-changing");
  element.motionTimer = window.setTimeout(() => {
    element.classList.remove("is-value-changing");
  }, 320);
}

function renderDashboard({ listMotion = "" } = {}) {
  const dashboard = appState.dashboard;
  if (!dashboard) {
    return;
  }

  const allSubscriptions = sortSubscriptionsByLatestUpdate(
    dashboard.subscriptions || [],
  );
  const updatedSubscriptions = allSubscriptions.filter(
    (subscription) => subscription.hasUnreadUpdate === true,
  );
  const filteringUpdates = renderUpdateBadge(updatedSubscriptions);

  const visibleSubscriptions = filteringUpdates
    ? updatedSubscriptions
    : allSubscriptions;
  library.refreshGroups(allSubscriptions);
  const searchMatches = watchlistSearchMatches(visibleSubscriptions.filter(library.matches));
  const subscriptions = sortSubscriptionsByLatestUpdate(
    searchMatches.map((match) => match.subscription),
  );
  const searchQuery = normalizeWatchlistSearchValue(
    appState.watchlistSearch.query,
  );
  const searching = Boolean(searchQuery);
  const renderContext = [
    filteringUpdates ? "updates" : "all",
    searchQuery,
    appState.watchlistSearch.selectedId || "",
  ].join("\u0000");
  if (appState.subscriptionRenderContext !== renderContext) {
    appState.subscriptionRenderContext = renderContext;
    appState.subscriptionRenderLimit = DEFAULT_SUBSCRIPTION_RENDER_LIMIT;
  }
  appState.subscriptionVisibleCount = subscriptions.length;
  const displayedSubscriptions = subscriptions.slice(
    0,
    appState.subscriptionRenderLimit,
  );
  const seasonCount = allSubscriptions.reduce(
    (sum, item) => sum + item.seasonCount,
    0,
  );
  setAnimatedText(elements.statSeries, allSubscriptions.length);
  setAnimatedText(elements.statSeasons, seasonCount);
  setAnimatedText(
    elements.statLastCheck,
    formatRelativeTime(dashboard.settings.lastCheckAt),
  );
  const pendingSummary = dashboard.settings.pendingNotificationCount
    ? ` · 待发送提醒 ${dashboard.settings.pendingNotificationCount} 条`
    : "";
  const filterSummary = filteringUpdates
    ? `有更新 ${updatedSubscriptions.length} 部`
    : "";
  const listSummary = searching
    ? `找到 ${subscriptions.length} 部${
        filteringUpdates ? "有更新的短剧" : ""
      }`
    : filteringUpdates
      ? filterSummary
      : `追更 ${allSubscriptions.length} 部`;
  elements.watchlistSummary.textContent = allSubscriptions.length
    ? `${listSummary}${
        searching || filteringUpdates
          ? ` · 共追更 ${allSubscriptions.length} 部`
          : ""
      } · 已收录 ${seasonCount} 季 · 自动检查已开启${pendingSummary}`
    : "粘贴红果分享内容，开始追更";
  elements.notificationState.textContent = notificationStateLabel(
    dashboard.settings,
  );
  elements.checkIndicator.hidden = !dashboard.app.checking;
  elements.checkAll.disabled =
    appState.loading ||
    dashboard.app.checking ||
    elements.checkAll.classList.contains("is-busy") ||
    allSubscriptions.length === 0;

  if (!allSubscriptions.length) {
    renderEmptyState();
  } else if (!subscriptions.length) {
    renderWatchlistSearchEmptyState({
      searching,
      updateOnly: filteringUpdates,
    });
  } else {
    const shouldAnimateList =
      Boolean(listMotion) || !appState.hasRenderedSubscriptionList;
    clearTimeout(appState.listMotionTimer);
    elements.subscriptionList.classList.remove("is-list-entering");
    elements.subscriptionList.removeAttribute("data-motion");
    elements.subscriptionList.innerHTML = renderSubscriptionGroups(
      displayedSubscriptions,
      {
        shownCount: displayedSubscriptions.length,
        totalCount: subscriptions.length,
      },
    );
    appState.hasRenderedSubscriptionList = true;
    if (shouldAnimateList) {
      elements.subscriptionList.dataset.motion = listMotion || "initial";
      elements.subscriptionList.classList.add("is-list-entering");
      appState.listMotionTimer = window.setTimeout(() => {
        elements.subscriptionList.classList.remove("is-list-entering");
        elements.subscriptionList.removeAttribute("data-motion");
      }, 760);
    }
  }
  renderWatchlistSearchCandidates(searchMatches);
  observeStatusGlowButtons();
  observeSubscriptionLoadMore();
  renderEvents(dashboard.events || []);
  document.dispatchEvent(new Event("scroll-controls:update"));
}

function dashboardFingerprint(dashboard) {
  try {
    return JSON.stringify(dashboard);
  } catch {
    return "";
  }
}

function dashboardRefreshDelay() {
  const exponent = Math.min(
    Math.max(appState.dashboardRefresh.failures - 1, 0),
    2,
  );
  return Math.min(
    DASHBOARD_REFRESH_INTERVAL_MS * 2 ** exponent,
    DASHBOARD_REFRESH_MAX_BACKOFF_MS,
  );
}

function clearDashboardRefreshTimer() {
  clearTimeout(appState.dashboardRefresh.timer);
  appState.dashboardRefresh.timer = null;
}

function scheduleDashboardRefresh(delay = DASHBOARD_REFRESH_INTERVAL_MS) {
  clearDashboardRefreshTimer();
  if (document.visibilityState !== "visible") {
    return;
  }
  appState.dashboardRefresh.timer = window.setTimeout(() => {
    appState.dashboardRefresh.timer = null;
    void refreshDashboardInBackground();
  }, Math.max(0, delay));
}

async function refreshDashboardInBackground() {
  const refreshState = appState.dashboardRefresh;
  if (document.visibilityState !== "visible") {
    return;
  }
  if (refreshState.inFlight || refreshState.activeRequests > 0) {
    scheduleDashboardRefresh(DASHBOARD_REFRESH_INTERVAL_MS);
    return;
  }

  clearDashboardRefreshTimer();
  refreshState.inFlight = true;
  let succeeded = false;
  try {
    succeeded = await loadDashboard({
      silent: true,
      background: true,
    });
  } finally {
    refreshState.inFlight = false;
    refreshState.failures = succeeded ? 0 : refreshState.failures + 1;
    scheduleDashboardRefresh(dashboardRefreshDelay());
  }
}

function refreshDashboardAfterPageEvent() {
  if (document.visibilityState !== "visible") {
    return;
  }
  clearTimeout(appState.dashboardRefresh.eventTimer);
  appState.dashboardRefresh.eventTimer = window.setTimeout(() => {
    appState.dashboardRefresh.eventTimer = null;
    clearDashboardRefreshTimer();
    void refreshDashboardInBackground();
  }, DASHBOARD_REFRESH_EVENT_DEBOUNCE_MS);
}

async function loadDashboard({
  silent = false,
  background = false,
  forceRender = false,
} = {}) {
  const refreshState = appState.dashboardRefresh;
  const requestSequence = ++refreshState.requestSequence;
  refreshState.activeRequests += 1;
  if (!silent) {
    setPageBusy(true);
  }
  try {
    const since = background && refreshState.version;
    const dashboard = await requestJson(since ? '/api/state?since=' + encodeURIComponent(since) : '/api/state', {
      method: "GET",
      timeoutMs: DASHBOARD_REQUEST_TIMEOUT_MS,
    });
    if (requestSequence !== refreshState.requestSequence) {
      return false;
    }
    if (dashboard.unchanged) {
      library.refreshDates();
      return true;
    }
    refreshState.version = dashboard.version;
    delete dashboard.version;
    if (dashboard.order) {
      const byId = new Map([...appState.dashboard.subscriptions, ...dashboard.subscriptions].map(item => [item.id, item]));
      dashboard.subscriptions = dashboard.order.map(id => byId.get(id));
      delete dashboard.order;
    }
    const nextFingerprint = dashboardFingerprint(dashboard);
    const hasChanged =
      !refreshState.fingerprint ||
      nextFingerprint !== refreshState.fingerprint;
    appState.dashboard = dashboard;
    refreshState.fingerprint = nextFingerprint;
    if (hasChanged || forceRender || !appState.hasRenderedSubscriptionList) {
      renderDashboard();
    }
    return true;
  } catch (error) {
    if (requestSequence !== refreshState.requestSequence) {
      return false;
    }
    if (!appState.dashboard) {
      elements.subscriptionList.innerHTML = `
        <div class="empty-state">
          <span class="empty-state__icon">${icon("alert")}</span>
          <h3>无法读取我的追更</h3>
          <p>${escapeHtml(error.message)}</p>
        </div>
      `;
    }
    if (!background) {
      showToast(error.message, "error");
    }
    return false;
  } finally {
    refreshState.activeRequests = Math.max(
      0,
      refreshState.activeRequests - 1,
    );
    if (
      !silent &&
      (requestSequence === refreshState.requestSequence ||
        refreshState.activeRequests === 0)
    ) {
      setPageBusy(false);
    }
  }
}

function openDialog(dialog) {
  if (!dialog) {
    return;
  }
  clearTimeout(dialog.closeMotionTimer);
  dialog.classList.remove("is-closing");
  if (!dialog.open) {
    dialog.showModal();
  }
}

function closeDialog(dialog) {
  if (!dialog?.open || dialog.classList.contains("is-closing")) {
    return;
  }
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (reduceMotion) {
    dialog.close();
    dialog.classList.remove("is-closing");
    return;
  }
  dialog.classList.add("is-closing");
  dialog.closeMotionTimer = window.setTimeout(() => {
    dialog.close();
    dialog.classList.remove("is-closing");
  }, 160);
}

function revealSubscriptionDetails(details) {
  if (!details) {
    return;
  }
  clearTimeout(details.detailsMotionTimer);
  details.classList.remove("is-collapsing");
  details.hidden = false;
  details.classList.remove("is-revealing");
  void details.offsetWidth;
  details.classList.add("is-revealing");
  details.detailsMotionTimer = window.setTimeout(() => {
    details.classList.remove("is-revealing");
  }, 300);
}

function hideSubscriptionDetails(details) {
  if (!details) {
    return;
  }
  clearTimeout(details.detailsMotionTimer);
  details.classList.remove("is-revealing");
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (reduceMotion) {
    details.classList.remove("is-collapsing");
    details.hidden = true;
    return;
  }
  details.classList.add("is-collapsing");
  details.detailsMotionTimer = window.setTimeout(() => {
    details.hidden = true;
    details.classList.remove("is-collapsing");
  }, 160);
}

function dialogFocusableElements(dialog) {
  return [...dialog.querySelectorAll(
    'button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])',
  )].filter((element) => element.getClientRects().length > 0);
}

for (const dialog of [
  elements.addDialog,
  elements.screenshotDialog,
  elements.accountDialog,
  elements.settingsDialog,
  elements.seasonDialog,
  elements.statusDialog,
  elements.deleteDialog,
  elements.eventsDialog,
]) {
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeDialog(dialog);
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") {
      return;
    }
    const focusable = dialogFocusableElements(dialog);
    if (!focusable.length) {
      event.preventDefault();
      dialog.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || !dialog.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || !dialog.contains(active))) {
      event.preventDefault();
      first.focus();
    }
  });
}

const MAX_SCREENSHOTS = 6;
const SCREENSHOT_ANALYZE_CONCURRENCY = 2;
const MAX_SCREENSHOT_BYTES = 8 * 1024 * 1024;
const MAX_SOURCE_SCREENSHOT_BYTES = 25 * 1024 * 1024;
const MAX_SOURCE_IMAGE_PIXELS = 24_000_000;
const SCREENSHOT_OUTPUT_SIDE = 1800;
const SCREENSHOT_OUTPUT_PIXELS = 4_500_000;
const SCREENSHOT_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

function screenshotMimeType(file) {
  const declaredType = String(file?.type || "").toLowerCase();
  if (SCREENSHOT_TYPES.has(declaredType)) {
    return declaredType;
  }
  const extension = String(file?.name || "")
    .toLowerCase()
    .split(".")
    .pop();
  if (extension === "jpg" || extension === "jpeg") {
    return "image/jpeg";
  }
  if (extension === "png") {
    return "image/png";
  }
  if (extension === "webp") {
    return "image/webp";
  }
  return "";
}

function loadScreenshotImage(file) {
  const objectUrl = URL.createObjectURL(file);
  const image = new Image();
  image.decoding = "async";
  image.src = objectUrl;
  return new Promise((resolve, reject) => {
    image.addEventListener(
      "load",
      () => {
        resolve({
          image,
          width: image.naturalWidth,
          height: image.naturalHeight,
          release: () => URL.revokeObjectURL(objectUrl),
        });
      },
      { once: true },
    );
    image.addEventListener(
      "error",
      () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error("图片无法解码，请改用 JPG、PNG 或 WebP 截图。"));
      },
      { once: true },
    );
  });
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("截图压缩失败，请换一张图片重试。"));
        }
      },
      type,
      quality,
    );
  });
}

async function prepareScreenshot(file) {
  const mimeType = screenshotMimeType(file);
  if (!mimeType) {
    throw new Error("仅支持 JPG、PNG 或 WebP 截图。");
  }
  if (file.size > MAX_SOURCE_SCREENSHOT_BYTES) {
    throw new Error("原图不能超过 25 MB，请先在相册中裁切后再试。");
  }

  const source = await loadScreenshotImage(file);
  let blob = file;
  let width = source.width;
  let height = source.height;
  let compressed = false;
  try {
    if (
      !source.width ||
      !source.height ||
      source.width * source.height > MAX_SOURCE_IMAGE_PIXELS
    ) {
      throw new Error("截图像素过大，请先裁切掉无关区域后再试。");
    }

    const scale = Math.min(
      1,
      SCREENSHOT_OUTPUT_SIDE / Math.max(source.width, source.height),
      Math.sqrt(
        SCREENSHOT_OUTPUT_PIXELS / (source.width * source.height),
      ),
    );
    const shouldCompress = scale < 1 || file.size > 6 * 1024 * 1024;
    if (shouldCompress) {
      width = Math.max(1, Math.round(source.width * scale));
      height = Math.max(1, Math.round(source.height * scale));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d", { alpha: false });
      if (!context) {
        throw new Error("浏览器无法准备截图，请更换浏览器后重试。");
      }
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, width, height);
      context.drawImage(source.image, 0, 0, width, height);
      blob = await canvasToBlob(canvas, "image/jpeg", 0.92);
      compressed = true;
    }
  } finally {
    source.release();
  }

  if (blob.size > MAX_SCREENSHOT_BYTES) {
    throw new Error("截图处理后仍超过 8 MB，请先裁切掉无关区域。");
  }
  return {
    blob,
    mimeType: compressed ? "image/jpeg" : mimeType,
    width,
    height,
    compressed,
  };
}

function screenshotCandidateStatus(status) {
  if (status === "updating") {
    return "更新中";
  }
  if (status === "completed") {
    return "已完结";
  }
  return "状态未知";
}

function normalizeScreenshotCandidate(candidate) {
  const seriesId = String(candidate?.seriesId || "");
  if (!/^\d{8,25}$/.test(seriesId)) {
    return null;
  }
  return {
    seriesId,
    title: String(candidate?.title || "").trim(),
    episodeCount: Math.max(0, Number(candidate?.episodeCount) || 0),
    status: String(candidate?.status || "unknown"),
    coverUrl: String(candidate?.coverUrl || ""),
    seriesGroupId: /^\d{8,25}$/.test(
      String(candidate?.seriesGroupId || ""),
    )
      ? String(candidate.seriesGroupId)
      : null,
    firstVisibleTime: candidate?.firstVisibleTime
      ? String(candidate.firstVisibleTime)
      : null,
  };
}

function screenshotItemDedupeKey(item) {
  const selectedCandidate = Array.isArray(item?.candidates)
    ? item.candidates.find(
        (candidate) => candidate.seriesId === item?.selectedSeriesId,
      )
    : null;
  const suggestedCandidate = Array.isArray(item?.candidates)
    ? item.candidates.find(
        (candidate) => candidate.seriesId === item?.suggestedSeriesId,
      )
    : null;
  const seriesGroupId =
    selectedCandidate?.seriesGroupId ||
    item?.seriesGroupId ||
    suggestedCandidate?.seriesGroupId;
  if (seriesGroupId) {
    return `group:${seriesGroupId}`;
  }
  const titleKey = String(
    item?.dedupeKey?.replace(/^title:/u, "") ||
      item?.title ||
      item?.rawTitle ||
      "",
  )
    .toLocaleLowerCase("zh-CN")
    .replace(/[^\p{L}\p{N}]/gu, "");
  return `title:${titleKey}`;
}

function candidatePriority(title, candidate) {
  const normalizedTitle = String(title || "")
    .toLocaleLowerCase("zh-CN")
    .replace(/[^\p{L}\p{N}]/gu, "");
  const normalizedCandidate = String(candidate?.title || "")
    .toLocaleLowerCase("zh-CN")
    .replace(/[^\p{L}\p{N}]/gu, "");
  if (!normalizedTitle || !normalizedCandidate) {
    return 0;
  }
  if (normalizedTitle === normalizedCandidate) {
    return 3;
  }
  if (
    normalizedTitle.includes(normalizedCandidate) ||
    normalizedCandidate.includes(normalizedTitle)
  ) {
    return 2;
  }
  return 1;
}

function screenshotSelectedCandidate(item) {
  return Array.isArray(item?.candidates)
    ? item.candidates.find(
        (candidate) => candidate.seriesId === item.selectedSeriesId,
      ) || null
    : null;
}

function screenshotReliableCandidate(item) {
  const suggested = Array.isArray(item?.candidates)
    ? item.candidates.find(
        (candidate) => candidate.seriesId === item.suggestedSeriesId,
      )
    : null;
  if (suggested) {
    return suggested;
  }
  if (
    item?.tutorialLike ||
    item?.searchError ||
    item?.candidates?.length !== 1
  ) {
    return null;
  }
  const soleCandidate = item.candidates[0];
  return candidatePriority(item.title, soleCandidate) >= 2
    ? soleCandidate
    : null;
}

function screenshotCandidateFreshness(candidate) {
  const timestamp = Date.parse(candidate?.firstVisibleTime || "");
  return Number.isFinite(timestamp) ? timestamp : 0;
}

function preferredScreenshotCandidate(current, next) {
  if (!current) {
    return next;
  }
  if (!next) {
    return current;
  }
  return screenshotCandidateFreshness(next) >
    screenshotCandidateFreshness(current)
    ? next
    : current;
}

function mergeScreenshotCandidateMetadata(current, next) {
  return {
    ...current,
    title: next.title || current.title,
    episodeCount: next.episodeCount || current.episodeCount,
    status:
      next.status && next.status !== "unknown"
        ? next.status
        : current.status,
    coverUrl: next.coverUrl || current.coverUrl,
    seriesGroupId: next.seriesGroupId || current.seriesGroupId,
    firstVisibleTime:
      next.firstVisibleTime || current.firstVisibleTime,
  };
}

function setScreenshotItemCandidate(
  item,
  candidate,
  { checked = true, automatic = false } = {},
) {
  item.selectedSeriesId = candidate?.seriesId || "";
  item.seriesGroupId = candidate?.seriesGroupId || null;
  item.checked = Boolean(candidate && checked);
  item.autoSelected = Boolean(candidate && checked && automatic);
  item.dedupeKey = screenshotItemDedupeKey(item);
}

function applyScreenshotAutomaticSelection(item) {
  const candidate = screenshotReliableCandidate(item);
  if (!candidate) {
    return false;
  }
  setScreenshotItemCandidate(item, candidate, {
    checked: true,
    automatic: true,
  });
  return true;
}

function screenshotSelectionStats(items = appState.screenshotItems) {
  const selectableItems = items.filter((item) =>
    screenshotSelectedCandidate(item),
  );
  const selectedItems = selectableItems.filter((item) => item.checked);
  const selectedIds = new Set(
    selectedItems.map((item) => item.selectedSeriesId),
  );
  const selectableIds = new Set(
    selectableItems.map((item) => item.selectedSeriesId),
  );
  const excludedCount = selectableItems.filter((item) => !item.checked).length;
  const reviewCount = items.length - selectableItems.length;
  return {
    selectedCount: selectedIds.size,
    selectableCount: selectableIds.size,
    excludedCount,
    reviewCount,
    allSelectableChecked:
      selectableItems.length > 0 &&
      selectableItems.every((item) => item.checked),
  };
}

function screenshotResultSelectionState(item) {
  const candidate = screenshotSelectedCandidate(item);
  if (!candidate) {
    return {
      className: "screenshot-result__selection-state--pending",
      label: "待核对",
    };
  }
  if (!item.checked) {
    return {
      className: "screenshot-result__selection-state--excluded",
      label: "已排除",
    };
  }
  return {
    className: "screenshot-result__selection-state--selected",
    label: item.autoSelected ? "已自动选择" : "已选择",
  };
}

function syncScreenshotResultRow(row, item) {
  if (!row || !item) {
    return;
  }
  const candidate = screenshotSelectedCandidate(item);
  const selectionState = screenshotResultSelectionState(item);
  row.classList.toggle(
    "screenshot-result--selected",
    Boolean(candidate && item.checked),
  );
  const state = row.querySelector("[data-screenshot-selection-state]");
  if (state) {
    state.className =
      `screenshot-result__selection-state ${selectionState.className}`;
    state.textContent = selectionState.label;
  }
  const checkbox = row.querySelector("[data-check-screenshot]");
  if (checkbox) {
    checkbox.disabled = !candidate || appState.screenshotFinished;
    checkbox.checked = Boolean(candidate && item.checked);
    checkbox.setAttribute(
      "aria-label",
      `加入本次导入：${candidate?.title || "所选官方短剧"}`,
    );
  }
  const reason = row.querySelector("[data-screenshot-reason]");
  if (reason) {
    const querySuffix =
      item.queryTruncated && item.query
        ? `搜索结果使用前 30 个字：${item.query}`
        : "";
    reason.classList.toggle(
      "screenshot-result__reason--error",
      Boolean(item.searchError),
    );
    reason.textContent = `${screenshotResultReason(item)}${querySuffix}`;
  }
}

function updateScreenshotControls() {
  const searching = appState.screenshotItems.some((item) => item.searching);
  const running =
    appState.screenshotPreparing ||
    appState.screenshotAnalyzing ||
    appState.screenshotImporting ||
    searching;
  const hasFiles = appState.screenshotFiles.length > 0;
  const stats = screenshotSelectionStats();

  elements.screenshotFiles.disabled =
    running || appState.screenshotFiles.length >= MAX_SCREENSHOTS;
  elements.screenshotPickerLabel.textContent = hasFiles
    ? appState.screenshotFiles.length >= MAX_SCREENSHOTS
      ? "已达上限"
      : "继续选择"
    : "选择截图";
  elements.screenshotPickerStatus.textContent = appState.screenshotPreparing
    ? "正在读取并准备图片…"
    : appState.screenshotFiles.length >= MAX_SCREENSHOTS
      ? `已添加 ${MAX_SCREENSHOTS} 张，达到本次上限`
      : hasFiles
        ? `已添加 ${appState.screenshotFiles.length} 张，可继续选择`
        : "可一次选择多张图片";
  elements.screenshotFiles
    .closest(".screenshot-file-field")
    ?.classList.toggle("is-disabled", elements.screenshotFiles.disabled);
  elements.analyzeScreenshots.disabled = running || !hasFiles;
  elements.importScreenshots.hidden =
    !appState.screenshotItems.length || appState.screenshotFinished;
  elements.importScreenshots.disabled =
    running || stats.selectedCount === 0 || appState.screenshotFinished;
  elements.selectAllScreenshots.disabled =
    running ||
    stats.selectableCount === 0 ||
    stats.allSelectableChecked ||
    appState.screenshotFinished;
  elements.clearScreenshotSelection.disabled =
    running || stats.selectedCount === 0 || appState.screenshotFinished;
  elements.screenshotContent.setAttribute("aria-busy", String(running));

  const analyzeBusy =
    appState.screenshotPreparing || appState.screenshotAnalyzing;
  elements.analyzeScreenshots.dataset.state = analyzeBusy
    ? appState.screenshotAnalyzing
      ? "running"
      : "busy"
    : appState.screenshotItems.length
      ? "rerun"
      : hasFiles && !running
        ? "ready"
        : "idle";
  elements.analyzeScreenshots.setAttribute(
    "aria-busy",
    String(analyzeBusy),
  );

  const analyzeLabel =
    elements.analyzeScreenshots.querySelector("[data-button-label]");
  if (analyzeLabel) {
    analyzeLabel.textContent = appState.screenshotAnalyzing
      ? "正在识别…"
      : appState.screenshotPreparing
        ? "正在准备…"
        : appState.screenshotItems.length
          ? "重新识别"
          : hasFiles
            ? `识别 ${appState.screenshotFiles.length} 张截图`
            : "识别截图";
  }

  if (!running) {
    const importLabel =
      elements.importScreenshots.querySelector("span:last-child");
    if (importLabel) {
      importLabel.textContent = stats.selectedCount
        ? `一次导入 ${stats.selectedCount} 部`
        : "一次导入";
    }
    const selectAllLabel =
      elements.selectAllScreenshots.querySelector("span:last-child");
    if (selectAllLabel) {
      selectAllLabel.textContent = stats.selectableCount
        ? `全选已匹配 ${stats.selectableCount} 部`
        : "全选已匹配";
    }
  }

  if (!appState.screenshotItems.length) {
    elements.screenshotResultsSummary.textContent = "";
    elements.screenshotSelectionCount.textContent = "";
    return;
  }

  const summaryParts = [
    `${appState.screenshotItems.length} 项 OCR 结果`,
    `${stats.selectedCount} 部已选择`,
  ];
  if (stats.reviewCount) {
    summaryParts.push(`${stats.reviewCount} 项待核对`);
  }
  if (stats.excludedCount) {
    summaryParts.push(`${stats.excludedCount} 项已排除`);
  }
  elements.screenshotResultsSummary.textContent = `${summaryParts.join("，")}。`;
  elements.screenshotSelectionCount.textContent = stats.selectedCount
    ? `已选择 ${stats.selectedCount} 部，可在底部一次导入。`
    : stats.selectableCount
      ? "已匹配项当前均未选择，请勾选后再导入。"
      : "还没有可导入的匹配项，请先核对下方结果。";
}

function renderScreenshotFiles() {
  elements.screenshotSelection.hidden = appState.screenshotFiles.length === 0;
  elements.screenshotFileCount.textContent = `${appState.screenshotFiles.length} / ${MAX_SCREENSHOTS} 张`;
  if (!appState.screenshotFiles.length) {
    elements.screenshotFileList.innerHTML = "";
    return;
  }

  const running =
    appState.screenshotPreparing ||
    appState.screenshotAnalyzing ||
    appState.screenshotImporting;
  elements.screenshotFileList.innerHTML = appState.screenshotFiles
    .map((file) => {
      const status =
        file.status === "analyzing"
          ? "正在识别"
          : file.status === "done"
            ? "识别完成"
            : file.status === "error"
              ? "识别失败"
              : "等待识别";
      return `
        <li class="screenshot-file" data-screenshot-file-id="${escapeHtml(
          file.id,
        )}">
          <img
            class="screenshot-file__preview"
            src="${escapeHtml(file.previewUrl)}"
            alt=""
            width="54"
            height="72"
          >
          <div class="screenshot-file__body">
            <strong>${escapeHtml(file.name)}</strong>
            <span>${file.width} × ${file.height}${file.compressed ? " · 已缩小" : ""}</span>
            <span class="screenshot-file__status screenshot-file__status--${escapeHtml(
              file.status,
            )}">${status}</span>
            ${
              file.error
                ? `<span class="screenshot-file__error">${escapeHtml(
                    file.error,
                  )}</span>`
                : ""
            }
          </div>
          <button
            class="icon-button screenshot-file__remove"
            type="button"
            data-remove-screenshot="${escapeHtml(file.id)}"
            aria-label="移除截图 ${escapeHtml(file.name)}"
            ${running ? "disabled" : ""}
          >
            ${icon("close")}
          </button>
        </li>
      `;
    })
    .join("");
}

function screenshotResultReason(item) {
  if (item.searchError) {
    return item.searchError;
  }
  if (item.tutorialLike) {
    return "疑似教程内容，默认不导入。确认是短剧时可手动搜索并勾选。";
  }
  if (!item.candidates.length) {
    return "没有找到官方候选。修改 OCR 标题后再搜索一次。";
  }
  if (!item.selectedSeriesId) {
    return item.selectionReason || "请核对候选并选择正确剧集。";
  }
  const selected = item.candidates.find(
    (candidate) => candidate.seriesId === item.selectedSeriesId,
  );
  return selected
    ? item.checked
      ? `已选择《${selected.title}》并加入本次导入。导入后会按官方分组核对并发现最新已发布季。`
      : `已匹配《${selected.title}》，当前未加入本次导入。`
    : item.selectionReason;
}

function renderScreenshotResults() {
  const items = appState.screenshotItems;
  elements.screenshotResults.hidden = items.length === 0;
  if (!items.length) {
    elements.screenshotResultList.innerHTML = "";
    elements.screenshotResultsSummary.textContent = "";
    updateScreenshotControls();
    return;
  }

  elements.screenshotResultList.innerHTML = items
    .map((item, index) => {
      const selectedCandidate = item.candidates.find(
        (candidate) => candidate.seriesId === item.selectedSeriesId,
      );
      const selectionState = screenshotResultSelectionState(item);
      const candidateOptions = item.candidates
        .map(
          (candidate) => `
            <option value="${escapeHtml(candidate.seriesId)}" ${
              candidate.seriesId === item.selectedSeriesId ? "selected" : ""
            }>
              ${escapeHtml(candidate.title)} · ${candidate.episodeCount} 集 · ${screenshotCandidateStatus(
                candidate.status,
              )}
            </option>
          `,
        )
        .join("");
      const controlsDisabled =
        item.searching ||
        appState.screenshotImporting ||
        appState.screenshotFinished;
      const reasonId = `screenshot-reason-${index + 1}`;
      return `
        <article
          class="screenshot-result ${
            item.checked && selectedCandidate
              ? "screenshot-result--selected"
              : ""
          }"
          data-item-key="${escapeHtml(item.key)}"
          aria-labelledby="screenshot-result-title-${index + 1}"
        >
          <div class="screenshot-result__header">
            <div>
              <h4 id="screenshot-result-title-${index + 1}">
                OCR 第 ${index + 1} 项
              </h4>
              <div class="screenshot-result__meta">
                <span>${escapeHtml(item.progress?.label || "集数未识别")}</span>
                <span>置信度 ${Math.round(item.confidence || 0)}%</span>
                ${
                  item.tutorialLike
                    ? '<span class="screenshot-result__tag">疑似教程</span>'
                    : ""
                }
                <span
                  class="screenshot-result__selection-state ${selectionState.className}"
                  data-screenshot-selection-state
                >${selectionState.label}</span>
              </div>
            </div>
            ${
              item.searching
                ? '<span class="screenshot-result__searching"><span class="spinner" aria-hidden="true"></span>搜索中</span>'
                : ""
            }
          </div>

          <div class="screenshot-title-row">
            <div class="field">
              <label for="screenshot-title-${index + 1}">OCR 识别标题（可修改）</label>
              <input
                id="screenshot-title-${index + 1}"
                type="text"
                value="${escapeHtml(item.title)}"
                maxlength="80"
                data-screenshot-title="${escapeHtml(item.key)}"
                ${controlsDisabled ? "disabled" : ""}
              >
            </div>
            <button
              class="button button--secondary screenshot-search-button"
              type="button"
              data-search-screenshot="${escapeHtml(item.key)}"
              ${controlsDisabled ? "disabled" : ""}
            >
              ${icon("search")}
              <span>重新搜索</span>
            </button>
          </div>

          <div class="field">
            <label for="screenshot-candidate-${index + 1}">匹配的官方短剧</label>
            <select
              id="screenshot-candidate-${index + 1}"
              data-screenshot-candidate="${escapeHtml(item.key)}"
              aria-describedby="${reasonId}"
              ${controlsDisabled || !item.candidates.length ? "disabled" : ""}
            >
              <option value="">请选择官方短剧</option>
              ${candidateOptions}
            </select>
          </div>

          <p
            class="screenshot-result__reason ${
              item.searchError ? "screenshot-result__reason--error" : ""
            }"
            id="${reasonId}"
            data-screenshot-reason
          >
            ${escapeHtml(screenshotResultReason(item))}
            ${
              item.queryTruncated
                ? `搜索结果使用前 30 个字：${escapeHtml(item.query)}`
                : ""
            }
          </p>

          <label
            class="check-field screenshot-result__confirm"
            for="screenshot-import-${index + 1}"
          >
            <input
              id="screenshot-import-${index + 1}"
              type="checkbox"
              data-check-screenshot="${escapeHtml(item.key)}"
              aria-label="加入本次导入：${
                selectedCandidate
                  ? escapeHtml(selectedCandidate.title)
                  : "所选官方短剧"
              }"
              ${item.checked ? "checked" : ""}
              ${!item.selectedSeriesId || controlsDisabled ? "disabled" : ""}
            >
            <span>加入本次导入</span>
          </label>
        </article>
      `;
    })
    .join("");
  updateScreenshotControls();
}

function clearScreenshotPreviewUrls() {
  for (const file of appState.screenshotFiles) {
    if (file.previewUrl) {
      URL.revokeObjectURL(file.previewUrl);
    }
  }
}

function invalidateScreenshotResults() {
  stopOperationProgressTracking("screenshotImport");
  appState.screenshotItems = [];
  appState.screenshotFinished = false;
  elements.screenshotResults.hidden = true;
  elements.screenshotImportOutcomes.hidden = true;
  elements.screenshotResultList.innerHTML = "";
  elements.screenshotOutcomeList.innerHTML = "";
  resetTaskProgress(elements.screenshotTaskProgress);
  updateScreenshotControls();
}

function resetScreenshotImport() {
  stopOperationProgressTracking("screenshotImport");
  clearScreenshotPreviewUrls();
  appState.screenshotFiles = [];
  appState.screenshotItems = [];
  appState.screenshotPreparing = false;
  appState.screenshotAnalyzing = false;
  appState.screenshotImporting = false;
  appState.screenshotFinished = false;
  elements.screenshotFiles.value = "";
  elements.screenshotSelection.hidden = true;
  elements.screenshotFileList.innerHTML = "";
  elements.screenshotResults.hidden = true;
  elements.screenshotResultList.innerHTML = "";
  elements.screenshotImportOutcomes.hidden = true;
  elements.screenshotOutcomeList.innerHTML = "";
  resetTaskProgress(elements.screenshotTaskProgress);
  setFormFeedback(elements.screenshotFeedback);
  renderScreenshotFiles();
  updateScreenshotControls();
}

async function handleScreenshotFiles() {
  if (
    appState.screenshotPreparing ||
    appState.screenshotAnalyzing ||
    appState.screenshotImporting
  ) {
    return;
  }
  const available = MAX_SCREENSHOTS - appState.screenshotFiles.length;
  const chosen = [...(elements.screenshotFiles.files || [])];
  elements.screenshotFiles.value = "";
  if (!chosen.length) {
    return;
  }
  if (available <= 0) {
    setFormFeedback(
      elements.screenshotFeedback,
      `一次最多选择 ${MAX_SCREENSHOTS} 张截图。`,
    );
    return;
  }

  const accepted = chosen.slice(0, available);
  const limitMessage =
    chosen.length > available
      ? `一次最多 ${MAX_SCREENSHOTS} 张，本次只处理前 ${available} 张。`
      : "";
  invalidateScreenshotResults();
  setFormFeedback(elements.screenshotFeedback);
  appState.screenshotPreparing = true;
  updateScreenshotControls();

  const errors = [];
  let addedCount = 0;
  for (let index = 0; index < accepted.length; index += 1) {
    const file = accepted[index];
    setFormFeedback(
      elements.screenshotFeedback,
      `正在准备第 ${index + 1} / ${accepted.length} 张截图…`,
      "success",
    );
    try {
      const prepared = await prepareScreenshot(file);
      appState.screenshotFiles.push({
        id: `screenshot-file-${++appState.screenshotSequence}`,
        name: file.name || `截图 ${appState.screenshotFiles.length + 1}`,
        previewUrl: URL.createObjectURL(prepared.blob),
        blob: prepared.blob,
        mimeType: prepared.mimeType,
        width: prepared.width,
        height: prepared.height,
        compressed: prepared.compressed,
        status: "ready",
        error: "",
      });
      addedCount += 1;
      renderScreenshotFiles();
    } catch (error) {
      errors.push(`${file.name || "未命名截图"}：${error.message}`);
    }
  }

  appState.screenshotPreparing = false;
  renderScreenshotFiles();
  updateScreenshotControls();
  const messages = [];
  if (limitMessage) {
    messages.push(limitMessage);
  }
  if (errors.length) {
    messages.push(...errors);
  }
  if (messages.length) {
    setFormFeedback(
      elements.screenshotFeedback,
      `${addedCount ? `已添加 ${addedCount} 张。` : ""}${messages.join(" ")}`,
    );
  } else if (addedCount) {
    setFormFeedback(
      elements.screenshotFeedback,
      `已添加 ${addedCount} 张截图，可以开始识别。`,
      "success",
    );
  }
}

function screenshotItemByKey(key) {
  return appState.screenshotItems.find((item) => item.key === key);
}

function mergeScreenshotResultItems(payloadItems) {
  const byKey = new Map(
    appState.screenshotItems.map((item) => [item.dedupeKey, item]),
  );
  for (const rawItem of Array.isArray(payloadItems) ? payloadItems : []) {
    const title = String(rawItem?.title || rawItem?.rawTitle || "").trim();
    const titleKey = `title:${String(
      rawItem?.dedupeKey || title,
    )
      .toLocaleLowerCase("zh-CN")
      .replace(/[^\p{L}\p{N}]/gu, "")}`;
    if (!title || titleKey === "title:") {
      continue;
    }
    const candidates = [];
    const candidateIds = new Set();
    for (const rawCandidate of Array.isArray(rawItem.candidates)
      ? rawItem.candidates
      : []) {
      const candidate = normalizeScreenshotCandidate(rawCandidate);
      if (candidate && !candidateIds.has(candidate.seriesId)) {
        candidateIds.add(candidate.seriesId);
        candidates.push(candidate);
      }
    }

    const suggestedCandidate = candidates.find(
      (candidate) => candidate.seriesId === rawItem.suggestedSeriesId,
    );
    const rawSeriesGroupId = String(rawItem.seriesGroupId || "");
    const seriesGroupId =
      (/^\d{8,25}$/.test(rawSeriesGroupId) ? rawSeriesGroupId : "") ||
      suggestedCandidate?.seriesGroupId ||
      null;
    const dedupeKey = seriesGroupId
      ? `group:${seriesGroupId}`
      : titleKey;
    const sameGroupItem = byKey.get(dedupeKey);
    const sameTitleItem = seriesGroupId ? byKey.get(titleKey) : null;
    let existing = sameGroupItem;
    if (
      !existing &&
      sameTitleItem &&
      (!sameTitleItem.seriesGroupId ||
        sameTitleItem.seriesGroupId === seriesGroupId)
    ) {
      existing = sameTitleItem;
    }
    if (existing) {
      const existingCandidates = new Map(
        existing.candidates.map((candidate) => [
          candidate.seriesId,
          candidate,
        ]),
      );
      for (const candidate of candidates) {
        const current = existingCandidates.get(candidate.seriesId);
        if (current) {
          const merged = mergeScreenshotCandidateMetadata(current, candidate);
          existingCandidates.set(candidate.seriesId, merged);
          const index = existing.candidates.findIndex(
            (item) => item.seriesId === candidate.seriesId,
          );
          if (index >= 0) {
            existing.candidates[index] = merged;
          }
        } else {
          existing.candidates.push(candidate);
          existingCandidates.set(candidate.seriesId, candidate);
        }
      }
      existing.confidence = Math.max(
        existing.confidence,
        Number(rawItem.confidence) || 0,
      );
      existing.seriesGroupId ||= seriesGroupId;
      const currentSuggested = existing.candidates.find(
        (candidate) =>
          candidate.seriesId === existing.suggestedSeriesId,
      );
      const nextSuggested = existing.candidates.find(
        (candidate) => candidate.seriesId === suggestedCandidate?.seriesId,
      );
      existing.suggestedSeriesId =
        preferredScreenshotCandidate(currentSuggested, nextSuggested)
          ?.seriesId || "";
      if (seriesGroupId) {
        byKey.delete(existing.dedupeKey);
        existing.dedupeKey = dedupeKey;
        byKey.set(dedupeKey, existing);
      }
      if (!existing.selectedSeriesId || existing.autoSelected) {
        applyScreenshotAutomaticSelection(existing);
      }
      continue;
    }

    const item = {
      key: `screenshot-item-${appState.screenshotItems.length + 1}`,
      dedupeKey,
      seriesGroupId,
      title,
      rawTitle: String(rawItem.rawTitle || title),
      confidence: Number(rawItem.confidence) || 0,
      progress: rawItem.progress || null,
      tutorialLike: Boolean(rawItem.tutorialLike),
      candidates,
      suggestedSeriesId: suggestedCandidate?.seriesId || "",
      selectedSeriesId: "",
      checked: false,
      autoSelected: false,
      searching: false,
      selectionReason: String(rawItem.selectionReason || ""),
      searchError: String(rawItem.searchError || ""),
      query: String(rawItem.query || ""),
      queryTruncated: Boolean(rawItem.queryTruncated),
    };
    applyScreenshotAutomaticSelection(item);
    appState.screenshotItems.push(item);
    byKey.set(dedupeKey, item);
  }
}

let screenshotWarmupPromise = null;

function warmupScreenshotOcr() {
  if (screenshotWarmupPromise) {
    return screenshotWarmupPromise;
  }
  screenshotWarmupPromise = requestJson(
    "/api/screenshot-import/warmup",
    {
      method: "POST",
      timeoutMs: SCREENSHOT_ANALYZE_TIMEOUT_MS,
    },
  )
    .catch(() => null)
    .finally(() => {
      screenshotWarmupPromise = null;
    });
  return screenshotWarmupPromise;
}

async function analyzeScreenshots() {
  if (
    !appState.screenshotFiles.length ||
    appState.screenshotPreparing ||
    appState.screenshotAnalyzing ||
    appState.screenshotImporting
  ) {
    return;
  }

  const runId = ++appState.screenshotRunId;
  appState.screenshotAnalyzing = true;
  appState.screenshotFinished = false;
  appState.screenshotItems = [];
  elements.screenshotResults.hidden = true;
  elements.screenshotImportOutcomes.hidden = true;
  elements.screenshotResultList.innerHTML = "";
  elements.screenshotOutcomeList.innerHTML = "";
  for (const file of appState.screenshotFiles) {
    file.status = "ready";
    file.error = "";
  }
  renderScreenshotFiles();
  updateScreenshotControls();

  let failedCount = 0;
  let completedCount = 0;
  let nextIndex = 0;
  const total = appState.screenshotFiles.length;
  warmupScreenshotOcr();

  async function analyzeNextFile() {
    while (nextIndex < total) {
      if (runId !== appState.screenshotRunId) {
        return;
      }
      const index = nextIndex;
      nextIndex += 1;
      const file = appState.screenshotFiles[index];
      file.status = "analyzing";
      renderScreenshotFiles();
      setFormFeedback(
        elements.screenshotFeedback,
        `正在本机识别截图 ${completedCount + 1} / ${total}…`,
        "success",
      );
      try {
        const payload = await requestJson("/api/screenshot-import/analyze", {
          method: "POST",
          headers: {
            "content-type": file.mimeType || file.blob.type,
          },
          body: file.blob,
          timeoutMs: SCREENSHOT_ANALYZE_TIMEOUT_MS,
        });
        if (runId !== appState.screenshotRunId) {
          return;
        }
        mergeScreenshotResultItems(payload.items);
        file.status = "done";
      } catch (error) {
        if (runId !== appState.screenshotRunId) {
          return;
        }
        failedCount += 1;
        file.status = "error";
        file.error = error.message;
      }
      completedCount += 1;
      renderScreenshotFiles();
    }
  }

  await Promise.all(
    Array.from(
      { length: Math.min(SCREENSHOT_ANALYZE_CONCURRENCY, total) },
      () => analyzeNextFile(),
    ),
  );
  if (runId !== appState.screenshotRunId) {
    return;
  }

  appState.screenshotAnalyzing = false;
  renderScreenshotFiles();
  renderScreenshotResults();
  if (!appState.screenshotItems.length) {
    setFormFeedback(
      elements.screenshotFeedback,
      failedCount
        ? "截图识别失败。请检查图片格式，或裁切出包含剧名和集数的区域后重试。"
        : "没有识别到可导入的剧集。请上传露出剧名和集数的收藏页截图。",
    );
    return;
  }

  const stats = screenshotSelectionStats();
  const recognitionSummary = failedCount
    ? `${failedCount} 张截图识别失败。`
    : "";
  const selectionSummary = stats.selectedCount
    ? `已自动选择 ${stats.selectedCount} 部，确认无误后可在底部一次导入。`
    : "暂未自动选择短剧，请核对下方结果后选择。";
  const reviewSummary = stats.reviewCount
    ? `另有 ${stats.reviewCount} 项需要人工核对。`
    : "";
  setFormFeedback(
    elements.screenshotFeedback,
    `识别完成。${recognitionSummary}${selectionSummary}${reviewSummary}`,
    failedCount ? "error" : "success",
  );
  elements.screenshotResultsTitle.focus();
}

async function searchScreenshotItem(key) {
  const item = screenshotItemByKey(key);
  const row = elements.screenshotResultList.querySelector(
    `[data-item-key="${key}"]`,
  );
  const input = row?.querySelector(`[data-screenshot-title="${key}"]`);
  if (!item || !input || item.searching || appState.screenshotFinished) {
    return;
  }

  const title = input.value.trim();
  setFieldError(input, false);
  if (!title) {
    setFieldError(input, true);
    setFormFeedback(elements.screenshotFeedback, "请先填写要搜索的剧名。");
    input.focus();
    return;
  }

  item.title = title;
  item.searching = true;
  item.searchError = "";
  item.suggestedSeriesId = "";
  item.selectionReason = "正在重新匹配官方短剧，请稍候。";
  setScreenshotItemCandidate(item, null, {
    checked: false,
    automatic: false,
  });
  renderScreenshotResults();
  setFormFeedback(
    elements.screenshotFeedback,
    `正在搜索《${title}》…`,
    "success",
  );
  const query = [...title].slice(0, 30).join("");
  try {
    const payload = await requestJson(
      `/api/series/search?query=${encodeURIComponent(query)}`,
      { method: "GET" },
    );
    const candidates = (Array.isArray(payload.results) ? payload.results : [])
      .map(normalizeScreenshotCandidate)
      .filter(Boolean)
      .sort(
        (left, right) =>
          candidatePriority(title, right) -
          candidatePriority(title, left),
      );
    item.candidates = candidates;
    const exact = candidates.find(
      (candidate) => candidatePriority(title, candidate) === 3,
    );
    const automaticCandidate =
      exact ||
      (candidates.length === 1 &&
      candidatePriority(title, candidates[0]) >= 2
        ? candidates[0]
        : null);
    item.suggestedSeriesId = automaticCandidate?.seriesId || "";
    setScreenshotItemCandidate(item, automaticCandidate, {
      checked: Boolean(automaticCandidate),
      automatic: Boolean(automaticCandidate),
    });
    item.query = query;
    item.queryTruncated = [...query].length < [...title].length;
    item.selectionReason = automaticCandidate
      ? "已自动匹配到较可信的官方候选。"
      : candidates.length
        ? "匹配度不足，请从官方候选中手动选择。"
      : "没有找到官方候选，请修改标题后重试。";
    setFormFeedback(
      elements.screenshotFeedback,
      candidates.length
        ? `《${title}》找到 ${candidates.length} 个官方候选。`
        : `没有找到《${title}》的官方候选。`,
      candidates.length ? "success" : "error",
    );
  } catch (error) {
    item.searchError = error.message;
    item.selectionReason = "搜索失败，请稍后修改标题重试。";
    setFormFeedback(elements.screenshotFeedback, error.message);
  } finally {
    item.searching = false;
    renderScreenshotResults();
    requestAnimationFrame(() => {
      const nextRow = elements.screenshotResultList.querySelector(
        `[data-item-key="${key}"]`,
      );
      const select = nextRow?.querySelector(
        `[data-screenshot-candidate="${key}"]`,
      );
      (select && !select.disabled ? select : nextRow?.querySelector("input"))
        ?.focus();
    });
  }
}

function renderScreenshotOutcomes(result, selectedItems) {
  const itemBySeriesId = new Map(
    selectedItems.map((item) => [
      item.selectedSeriesId,
      item.candidates.find(
        (candidate) => candidate.seriesId === item.selectedSeriesId,
      ),
    ]),
  );
  const outcomes = Array.isArray(result?.outcomes) ? result.outcomes : [];
  elements.screenshotOutcomeList.innerHTML = outcomes
    .map((outcome) => {
      const candidate = itemBySeriesId.get(outcome.seriesId);
      const title = outcome.title || candidate?.title || "未知短剧";
      const statusLabel =
        outcome.status === "imported"
          ? "已导入"
          : outcome.status === "skipped"
            ? "已跳过"
            : "失败";
      return `
        <li class="screenshot-outcome screenshot-outcome--${escapeHtml(
          outcome.status,
        )}">
          <span class="screenshot-outcome__icon">${icon(
            outcome.status === "imported"
              ? "check"
              : outcome.status === "skipped"
                ? "clock"
                : "alert",
          )}</span>
          <div>
            <strong>${statusLabel} · ${escapeHtml(title)}</strong>
            <p>${escapeHtml(outcome.message || "")}</p>
          </div>
        </li>
      `;
    })
    .join("");
  elements.screenshotImportOutcomes.hidden = outcomes.length === 0;
}

async function importSelectedScreenshots() {
  if (
    appState.screenshotImporting ||
    appState.screenshotFinished ||
    appState.screenshotAnalyzing
  ) {
    return;
  }
  const selectedItems = appState.screenshotItems.filter(
    (item) => item.checked && item.selectedSeriesId,
  );
  const seriesIds = [
    ...new Set(selectedItems.map((item) => item.selectedSeriesId)),
  ];
  if (!seriesIds.length) {
    setFormFeedback(
      elements.screenshotFeedback,
      "请至少核对并勾选一部要导入的短剧。",
    );
    return;
  }

  appState.screenshotImporting = true;
  setButtonBusy(elements.importScreenshots, true, "正在导入…");
  updateScreenshotControls();
  setFormFeedback(
    elements.screenshotFeedback,
    `正在导入 ${seriesIds.length} 部短剧，并检查同系列最新已发布季…`,
    "success",
  );
  const progressTracker = startOperationProgressTracking({
    key: "screenshotImport",
    statusPath: "/api/screenshot-import/import/status",
    containers: elements.screenshotTaskProgress,
    initialProgress: {
      overall: {
        label: "导入任务进度",
        current: 0,
        total: 4,
      },
      stage: {
        label: "正在提交截图导入任务",
        current: null,
        total: null,
      },
    },
    runningStatusText: "导入中",
    successStatusText: "导入完成",
    errorStatusText: "导入失败",
    runningDetail: `正在导入 ${seriesIds.length} 部短剧，并准备读取官方详情。`,
  });
  try {
    const payload = await requestJson("/api/screenshot-import/import", {
      method: "POST",
      body: JSON.stringify({ seriesIds }),
      timeoutMs: SCREENSHOT_IMPORT_TIMEOUT_MS,
    });
    const result = payload.result || {};
    const outcomeBySeriesId = new Map(
      (Array.isArray(result.outcomes) ? result.outcomes : []).map(
        (outcome) => [outcome.seriesId, outcome],
      ),
    );
    for (const item of selectedItems) {
      const outcome = outcomeBySeriesId.get(item.selectedSeriesId);
      if (outcome && outcome.status !== "failed") {
        item.checked = false;
        item.autoSelected = false;
      }
    }
    appState.screenshotFinished = !(Number(result.failedCount) > 0);
    const hasProblems =
      result.failedCount > 0 || result.checkErrors > 0;
    const resultMessage =
      Number(result.failedCount) > 0
        ? `${payload.message} 失败项已保留，可直接再次导入。`
        : payload.message;
    renderScreenshotOutcomes(result, selectedItems);
    renderScreenshotResults();
    setFormFeedback(
      elements.screenshotFeedback,
      resultMessage,
      hasProblems ? "error" : "success",
    );
    if (hasProblems) {
      await progressTracker.fail(new Error(resultMessage));
    } else {
      await progressTracker.complete({ message: resultMessage });
    }
    showToast(resultMessage, hasProblems ? "error" : "success");
    await loadDashboard({ silent: true });
    elements.screenshotOutcomeTitle.focus();
  } catch (error) {
    await progressTracker.fail(error);
    setFormFeedback(elements.screenshotFeedback, error.message);
  } finally {
    progressTracker.stop();
    appState.screenshotImporting = false;
    setButtonBusy(elements.importScreenshots, false);
    updateScreenshotControls();
  }
}

elements.screenshotFiles.addEventListener("change", () => {
  void handleScreenshotFiles();
});

elements.screenshotFileList.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove-screenshot]");
  if (!removeButton) {
    return;
  }
  const fileId = removeButton.dataset.removeScreenshot;
  const file = appState.screenshotFiles.find((item) => item.id === fileId);
  if (file?.previewUrl) {
    URL.revokeObjectURL(file.previewUrl);
  }
  appState.screenshotFiles = appState.screenshotFiles.filter(
    (item) => item.id !== fileId,
  );
  invalidateScreenshotResults();
  setFormFeedback(
    elements.screenshotFeedback,
    appState.screenshotFiles.length
      ? "截图已移除，请重新识别剩余截图。"
      : "尚未添加截图。",
    appState.screenshotFiles.length ? "error" : "error",
  );
  renderScreenshotFiles();
});

elements.analyzeScreenshots.addEventListener("click", () => {
  void analyzeScreenshots();
});

elements.selectAllScreenshots.addEventListener("click", () => {
  let changedCount = 0;
  for (const item of appState.screenshotItems) {
    if (screenshotSelectedCandidate(item) && !item.checked) {
      item.checked = true;
      item.autoSelected = false;
      changedCount += 1;
    }
  }
  renderScreenshotResults();
  if (changedCount) {
    setFormFeedback(
      elements.screenshotFeedback,
      `已选择全部 ${screenshotSelectionStats().selectedCount} 部已匹配短剧。`,
      "success",
    );
  }
});

elements.clearScreenshotSelection.addEventListener("click", () => {
  let changedCount = 0;
  for (const item of appState.screenshotItems) {
    if (item.checked) {
      item.checked = false;
      item.autoSelected = false;
      changedCount += 1;
    }
  }
  renderScreenshotResults();
  if (changedCount) {
    setFormFeedback(
      elements.screenshotFeedback,
      "已取消全部选择。仍可单独勾选需要导入的短剧。",
      "success",
    );
  }
});

elements.screenshotResultList.addEventListener("input", (event) => {
  const input = event.target.closest("[data-screenshot-title]");
  if (!input) {
    return;
  }
  const item = screenshotItemByKey(input.dataset.screenshotTitle);
  if (item) {
    item.title = input.value;
  }
  setFieldError(input, false);
});

elements.screenshotResultList.addEventListener("change", (event) => {
  const select = event.target.closest("[data-screenshot-candidate]");
  if (select) {
    const item = screenshotItemByKey(select.dataset.screenshotCandidate);
    if (!item) {
      return;
    }
    const selectedCandidate = item.candidates.find(
      (option) => option.seriesId === select.value,
    );
    setScreenshotItemCandidate(item, selectedCandidate, {
      checked: Boolean(selectedCandidate),
      automatic: false,
    });
    const row = select.closest("[data-item-key]");
    syncScreenshotResultRow(row, item);
    updateScreenshotControls();
    return;
  }

  const checkbox = event.target.closest("[data-check-screenshot]");
  if (!checkbox) {
    return;
  }
  const item = screenshotItemByKey(checkbox.dataset.checkScreenshot);
  if (item) {
    item.checked = checkbox.checked;
    item.autoSelected = false;
    syncScreenshotResultRow(checkbox.closest("[data-item-key]"), item);
  }
  updateScreenshotControls();
});

elements.screenshotResultList.addEventListener("click", (event) => {
  const searchButton = event.target.closest("[data-search-screenshot]");
  if (searchButton) {
    void searchScreenshotItem(searchButton.dataset.searchScreenshot);
  }
});

elements.importScreenshots.addEventListener("click", () => {
  void importSelectedScreenshots();
});

elements.openScreenshotImport.addEventListener("click", () => {
  appState.screenshotReturnFocus = document.activeElement;
  resetScreenshotImport();
  openDialog(elements.screenshotDialog);
  void warmupScreenshotOcr();
  requestAnimationFrame(() => {
    elements.screenshotFiles.focus();
  });
});

elements.screenshotDialog.addEventListener("close", () => {
  const returnFocus = appState.screenshotReturnFocus;
  appState.screenshotReturnFocus = null;
  appState.screenshotRunId += 1;
  resetScreenshotImport();
  requestAnimationFrame(() => returnFocus?.focus());
});

function isAccountRequestAbort(error) {
  return error?.name === "AbortError";
}

function accountRunIsCurrent(generation) {
  return appState.account.requestGeneration === generation;
}

function clearAccountPollTimer() {
  if (appState.account.pollTimer !== null) {
    window.clearTimeout(appState.account.pollTimer);
    appState.account.pollTimer = null;
  }
}

function clearAccountLoginRetryTimer() {
  if (appState.account.loginRetryTimer !== null) {
    window.clearTimeout(appState.account.loginRetryTimer);
    appState.account.loginRetryTimer = null;
  }
}

function clearAccountQrImageRetryTimer() {
  if (appState.account.qrImageRetryTimer !== null) {
    window.clearTimeout(appState.account.qrImageRetryTimer);
    appState.account.qrImageRetryTimer = null;
  }
}

function clearSmsPollTimer() {
  if (appState.account.smsPollTimer !== null) {
    window.clearTimeout(appState.account.smsPollTimer);
    appState.account.smsPollTimer = null;
  }
}

function clearSmsCountdownTimer() {
  if (appState.account.smsCountdownTimer !== null) {
    window.clearInterval(appState.account.smsCountdownTimer);
    appState.account.smsCountdownTimer = null;
  }
}

function cancelAccountLoginSession(loginId) {
  if (!loginId) {
    return;
  }
  void fetch(`/api/account/login/${encodeURIComponent(loginId)}`, {
    method: "DELETE",
    cache: "no-store",
    keepalive: true,
  }).catch(() => {});
}

function cancelAccountSmsLoginSession(loginId) {
  if (!loginId) {
    return;
  }
  void fetch(`/api/account/sms-login/${encodeURIComponent(loginId)}`, {
    method: "DELETE",
    cache: "no-store",
    keepalive: true,
  }).catch(() => {});
}

function newAccountRun() {
  clearAccountPollTimer();
  clearAccountLoginRetryTimer();
  clearAccountQrImageRetryTimer();
  clearSmsPollTimer();
  appState.account.controller?.abort();
  appState.account.requestGeneration += 1;
  appState.account.controller = new AbortController();
  return {
    generation: appState.account.requestGeneration,
    controller: appState.account.controller,
  };
}

function setAccountFeedback(message = "", type = "error") {
  setFormFeedback(elements.accountFeedback, message, type);
}

function setAccountBusy(busy) {
  appState.account.busy = busy;
  elements.accountContent.setAttribute(
    "aria-busy",
    String(busy),
  );
  updateAccountControls();
}

function accountLoginMethodIsBusy(method) {
  if (method === "sms") {
    return appState.account.smsBusy;
  }
  return Boolean(
    appState.account.busy &&
      ["preparing", "pending", "profile_loading"].includes(
        appState.account.loginStatus,
      ),
  );
}

function resetAccountQrLoginState() {
  clearAccountPollTimer();
  clearAccountLoginRetryTimer();
  clearAccountQrImageRetryTimer();
  appState.account.loginId = "";
  appState.account.loginExpiresAt = "";
  appState.account.loginStatus = "idle";
  appState.account.pollFailures = 0;
}

function setAccountQrExpiry(expiresAt) {
  const timestamp = Date.parse(expiresAt || "");
  if (!Number.isFinite(timestamp)) {
    elements.accountQrExpiry.textContent = "";
    return;
  }
  elements.accountQrExpiry.textContent =
    timestamp <= Date.now()
      ? "二维码已过期"
      : `二维码有效期至 ${formatDateTime(
          new Date(timestamp).toISOString(),
        )}`;
}

function accountQrPollIsCurrent(generation, loginId) {
  return (
    accountRunIsCurrent(generation) &&
    (appState.account.loginId === loginId ||
      appState.account.loginStatus === "profile_loading")
  );
}

function resetAccountQr() {
  clearAccountQrImageRetryTimer();
  elements.accountQrImage.onload = null;
  elements.accountQrImage.onerror = null;
  elements.accountQrImage.hidden = true;
  elements.accountQrImage.removeAttribute("src");
  elements.accountQrPlaceholder.hidden = false;
  elements.accountQrSpinner.hidden = false;
  elements.accountLoginRetry.hidden = true;
  setAccountLoginRetryLabel("重新生成二维码");
  elements.accountQrExpiry.textContent = "";
}

function setAccountLoginRetryLabel(label) {
  const text = elements.accountLoginRetry.querySelector("span");
  if (text) {
    text.textContent = label;
  }
}

function setAccountLoginMethod(method, { focus = false } = {}) {
  const nextMethod = method === "sms" ? "sms" : "qr";
  appState.account.loginMethod = nextMethod;
  for (const tab of elements.accountLoginTabs) {
    const selected = tab.dataset.accountLoginMethod === nextMethod;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    if (selected && focus) {
      tab.focus();
    }
  }
  for (const panel of elements.accountLoginPanels) {
    panel.hidden = panel.dataset.accountLoginPanel !== nextMethod;
  }
}

function resetAccountSms({ clearInputs = false } = {}) {
  clearSmsPollTimer();
  clearSmsCountdownTimer();
  appState.account.smsLoginId = "";
  appState.account.smsStatus = "idle";
  appState.account.smsRetryAfterSeconds = 0;
  appState.account.smsBusy = false;
  appState.account.smsQrFallbackRequired = false;
  elements.accountSmsForm.removeAttribute("aria-busy");
  if (clearInputs) {
    elements.accountSmsForm.reset();
    setFieldError(elements.accountSmsMobile, false);
    setFieldError(elements.accountSmsCode, false);
  }
  elements.accountSmsLoginStatus.textContent =
    "输入手机号后获取验证码。";
  elements.accountSmsUseQr.hidden = true;
  elements.accountSmsSendCode.classList.remove("is-busy");
  elements.accountSmsSendCode.removeAttribute("aria-busy");
  const sendLabel = elements.accountSmsSendCode.querySelector(
    "[data-button-label]",
  );
  if (sendLabel) {
    sendLabel.textContent = "发送验证码";
  }
  delete elements.accountSmsSendCode.dataset.idleLabel;
  updateAccountControls();
}

function switchAccountLoginMethod(method, { focus = false } = {}) {
  const nextMethod = method === "sms" ? "sms" : "qr";
  if (appState.account.loginMethod === nextMethod) {
    setAccountLoginMethod(nextMethod, { focus });
    if (
      nextMethod === "qr" &&
      ["failed", "expired"].includes(appState.account.loginStatus)
    ) {
      restartAccountQrLogin();
    }
    return;
  }
  if (
    nextMethod === "sms" &&
    appState.account.loginMethod === "qr" &&
    appState.account.loginStatus === "profile_loading"
  ) {
    setAccountLoginMethod(nextMethod, { focus });
    elements.accountSmsLoginStatus.textContent =
      "登录已确认，正在读取账号资料…";
    return;
  }
  const qrLoginId = appState.account.loginId;
  const smsLoginId = appState.account.smsLoginId;
  const run = newAccountRun();
  resetAccountQrLoginState();
  cancelAccountLoginSession(qrLoginId);
  resetAccountSms();
  cancelAccountSmsLoginSession(smsLoginId);
  setAccountLoginMethod(nextMethod, { focus });
  if (nextMethod === "qr") {
    void beginAccountLogin(run);
    return;
  }
  elements.accountSmsMobile.focus({ preventScroll: true });
}

function maskSmsLoginNumber(countryCode, mobile) {
  const code = String(countryCode || "").replace(/^\+/, "");
  const digits = String(mobile || "").replace(/\D/g, "");
  const visible = digits.slice(-4);
  return `+${code} ${"*".repeat(Math.max(3, digits.length - 4))}${visible}`;
}

function validateSmsMobileInput() {
  const countryCode = elements.accountSmsCountryCode.value;
  const mobile = elements.accountSmsMobile.value.trim();
  const normalized = mobile.replace(/[\s()-]/g, "");
  let message = "";
  if (!/^\d{1,4}$/.test(countryCode) || countryCode === "0") {
    message = "手机号区号格式不正确。";
  } else if (!/^\d{5,15}$/.test(normalized) || normalized.startsWith("0")) {
    message = "手机号格式不正确，请检查后重试。";
  } else if (countryCode === "86" && !/^1\d{10}$/.test(normalized)) {
    message = "中国大陆手机号应为 1 开头的 11 位数字。";
  }
  setFieldError(elements.accountSmsMobile, Boolean(message));
  return {
    valid: !message,
    message,
    countryCode,
    mobile,
  };
}

function updateSmsCountdown() {
  const remaining = Math.max(
    0,
    Number(appState.account.smsRetryAfterSeconds) || 0,
  );
  const label = elements.accountSmsSendCode.querySelector(
    "[data-button-label]",
  );
  if (remaining > 0) {
    elements.accountSmsSendCode.disabled = true;
    if (label) {
      label.textContent = `${remaining} 秒后重发`;
    }
    return;
  }
  clearSmsCountdownTimer();
  elements.accountSmsSendCode.disabled =
    appState.account.smsBusy || appState.account.busy;
  if (label) {
    label.textContent = "重新发送";
  }
}

function startSmsCountdown(seconds) {
  clearSmsCountdownTimer();
  const initial = Math.max(
    0,
    Number(seconds) || ACCOUNT_SMS_DEFAULT_RETRY_SECONDS,
  );
  appState.account.smsRetryAfterSeconds = initial;
  updateSmsCountdown();
  if (initial <= 0) {
    return;
  }
  appState.account.smsCountdownTimer = window.setInterval(() => {
    appState.account.smsRetryAfterSeconds = Math.max(
      0,
      appState.account.smsRetryAfterSeconds - 1,
    );
    updateSmsCountdown();
  }, 1_000);
}

function showAccountLoginPending(message = "正在生成登录二维码…") {
  elements.accountLoginView.hidden = false;
  elements.accountProfileView.hidden = true;
  resetAccountQr();
  elements.accountQrPlaceholderText.textContent = message;
  elements.accountLoginStatus.textContent = message;
  elements.accountLoginRetry.hidden = true;
  appState.account.loginStatus = "preparing";
  updateAccountControls();
}

function showAccountLoginFailure(
  message,
  {
    title = "二维码生成失败",
    retryLabel = "重新生成二维码",
  } = {},
) {
  const loginId = appState.account.loginId;
  clearAccountQrImageRetryTimer();
  elements.accountLoginView.hidden = false;
  elements.accountProfileView.hidden = true;
  elements.accountQrImage.hidden = true;
  elements.accountQrPlaceholder.hidden = false;
  elements.accountQrSpinner.hidden = true;
  elements.accountQrPlaceholderText.textContent = title;
  elements.accountQrExpiry.textContent = "";
  elements.accountLoginStatus.textContent = message;
  elements.accountLoginRetry.hidden = false;
  setAccountLoginRetryLabel(retryLabel);
  appState.account.loginStatus = "failed";
  appState.account.loginId = "";
  clearAccountPollTimer();
  updateAccountControls();
  cancelAccountLoginSession(loginId);
}

function showSmsLoginFailure(message, { offerQr = false } = {}) {
  const loginId = appState.account.smsLoginId;
  appState.account.smsLoginId = "";
  appState.account.smsStatus = "failed";
  appState.account.smsQrFallbackRequired = offerQr;
  clearSmsPollTimer();
  clearSmsCountdownTimer();
  cancelAccountSmsLoginSession(loginId);
  elements.accountSmsLoginStatus.textContent = message;
  elements.accountSmsSendCode.disabled =
    appState.account.busy || appState.account.smsBusy;
  elements.accountSmsSubmit.disabled = true;
  elements.accountSmsUseQr.hidden = !offerQr;
  setFieldError(elements.accountSmsCode, false);
  updateAccountControls();
  if (offerQr) {
    requestAnimationFrame(() => {
      elements.accountSmsUseQr.scrollIntoView({
        block: "nearest",
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches
          ? "auto"
          : "smooth",
      });
      elements.accountSmsUseQr.focus({ preventScroll: true });
    });
  }
}

function showAccountLoginExpired(message = "二维码已失效，请重新获取。") {
  clearAccountQrImageRetryTimer();
  elements.accountLoginView.hidden = false;
  elements.accountProfileView.hidden = true;
  elements.accountQrImage.hidden = true;
  elements.accountQrPlaceholder.hidden = false;
  elements.accountQrSpinner.hidden = true;
  elements.accountQrPlaceholderText.textContent = "二维码已失效";
  elements.accountLoginStatus.textContent = message;
  elements.accountLoginRetry.hidden = false;
  setAccountLoginRetryLabel("重新生成二维码");
  appState.account.loginStatus = "expired";
  appState.account.loginId = "";
  clearAccountPollTimer();
  updateAccountControls();
}

function accountSnapshotCount(snapshot, key) {
  const category = snapshot?.categories?.[key];
  if (category?.status !== "ok") {
    return "—";
  }
  return String(
    Number(category.count) || category.items?.length || 0,
  );
}

function accountSyncMessage(data) {
  const sync = appState.account.sync || {};
  const recordCount = Array.isArray(sync.latest?.items)
    ? sync.latest.items.length
    : 0;
  const recordText = recordCount ? `，共 ${recordCount} 条记录` : "";
  if (sync.running) {
    return "正在同步账号收藏、预约和我的追更…";
  }
  if (sync.lastResult === "error") {
    const message = sync.lastError || "上次同步未完成，请稍后重试。";
    return recordCount
      ? `${message} 已记录 ${recordCount} 条处理结果。`
      : message;
  }
  if (sync.lastResult === "partial") {
    return sync.lastError
      ? `部分同步完成${recordText}：${sync.lastError}`
      : `部分同步完成${recordText}，稍后会自动重试。`;
  }
  if (sync.lastResult === "success") {
    return `最近一次同步完成：导入 ${
      sync.importedCount || 0
    } 部，上传 ${sync.uploadedCount || 0} 部，移除 ${
      sync.removedRemoteCount || 0
    } 项，账号删除后移出 ${sync.removedLocalCount || 0} 部${recordText}。`;
  }
  return data?.authenticated
    ? "首次同步会合并账号与本地记录；之后按双方新增和删除进行双向同步。"
    : "登录后，账号收藏和预约会导入我的追更，我的追更会同步为收藏。";
}

function accountSyncTriggerLabel(trigger) {
  return (
    {
      login: "登录全量同步",
      manual: "手动同步",
      cron: "自动同步",
    }[trigger] || "账号同步"
  );
}

function accountSyncItemMeta(kind) {
  return (
    {
      imported: {
        label: "导入追更",
        icon: "plus",
        className: "is-imported",
      },
      uploaded: {
        label: "写入账号",
        icon: "check",
        className: "is-uploaded",
      },
      removed: {
        label: "账号移除",
        icon: "minus",
        className: "is-removed",
      },
      removedLocal: {
        label: "账号删除后移出",
        icon: "trash",
        className: "is-removed",
      },
      skipped: {
        label: "跳过",
        icon: "clock",
        className: "is-skipped",
      },
      failed: {
        label: "同步失败",
        icon: "alert",
        className: "is-failed",
      },
    }[kind] || {
      label: "处理",
      icon: "refresh",
      className: "is-neutral",
    }
  );
}

function accountSyncItemsMarkup(items) {
  return `<ul class="account-sync-details__list">
    ${items
      .map((item) => {
        const meta = accountSyncItemMeta(item.kind);
        return `
          <li class="account-sync-details__item ${meta.className}">
            <span class="account-sync-details__kind">
              <span class="account-sync-details__item-icon" aria-hidden="true">
                ${icon(meta.icon)}
              </span>
              ${escapeHtml(meta.label)}
            </span>
            <div class="account-sync-details__item-copy">
              <strong>《${escapeHtml(item.title || "未命名短剧")}》</strong>
              ${
                item.message
                  ? `<p>${escapeHtml(item.message)}</p>`
                  : ""
              }
            </div>
          </li>
        `;
      })
      .join("")}
  </ul>`;
}

function accountSyncDetailsMarkup(sync = {}) {
  if (sync.running) {
    return `
      <div class="account-sync-details__empty">
        <strong>正在同步</strong>
        <p>同步完成后会逐部列出本次有变化的短剧。</p>
      </div>
    `;
  }

  const latest = sync.latest;
  if (!latest) {
    return `
      <div class="account-sync-details__empty">
        <strong>还没有同步记录</strong>
        <p>完成一次账号同步后，这里会逐部显示导入和写入结果。</p>
      </div>
    `;
  }

  const items = Array.isArray(latest.items) ? latest.items : [];
  const changedCount =
    Number(latest.importedCount || 0) +
    Number(latest.uploadedCount || 0) +
    Number(latest.removedRemoteCount || 0) +
    Number(latest.removedLocalCount || 0);
  const resultLabel =
    latest.result === "success"
      ? "同步完成"
      : latest.result === "partial"
        ? "部分完成"
        : "同步失败";
  const emptyTitle = changedCount
    ? "本次同步未记录逐部明细"
    : latest.result === "error"
      ? "同步未完成，本次未处理短剧变化"
      : "本次没有短剧变化";
  const emptyDescription = changedCount
    ? "这条记录来自旧版本，下次同步会显示逐部短剧结果。"
    : latest.result === "error"
      ? "请根据下方错误信息重试，成功后会逐部显示同步结果。"
      : "账号收藏、预约与我的追更已经一致，无需新增或移除。";
  const itemMarkup = items.length
    ? accountSyncItemsMarkup(items)
    : `<div class="account-sync-details__empty account-sync-details__empty--inline">
        <strong>${emptyTitle}</strong>
        <p>${emptyDescription}</p>
      </div>`;

  return `
    <div class="account-sync-details__header">
      <div>
        <span class="account-sync-details__trigger">
          ${escapeHtml(accountSyncTriggerLabel(latest.trigger))}
        </span>
        <strong>${escapeHtml(resultLabel)}</strong>
      </div>
      <time datetime="${escapeHtml(latest.completedAt || "")}">
        ${escapeHtml(formatDateTime(latest.completedAt))}
      </time>
    </div>
    ${itemMarkup}
    ${
      latest.errors?.length
        ? `<p class="account-sync-details__error">${escapeHtml(
            latest.errors.slice(0, 3).join("；"),
          )}</p>`
        : ""
    }
  `;
}

function renderAccountSyncDetails(sync = {}) {
  const markup = accountSyncDetailsMarkup(sync);
  elements.accountSyncDetails.innerHTML = markup;
  elements.settingsAccountSyncDetails.innerHTML = markup;
}

function renderAccountProfile() {
  const data = appState.account.data;
  const sync = appState.account.sync || {};
  elements.accountLoginView.hidden = true;
  elements.accountProfileView.hidden = false;
  elements.accountProfileName.textContent =
    data?.profile?.name || data?.snapshot?.profile?.name || "红果用户";
  elements.accountFavoriteCount.textContent = accountSnapshotCount(
    data?.snapshot,
    "favorites",
  );
  const onlineReservations = accountSnapshotCount(
    data?.snapshot,
    "reservationsOnline",
  );
  const upcomingReservations = accountSnapshotCount(
    data?.snapshot,
    "reservationsUpcoming",
  );
  elements.accountReservationCount.textContent =
    onlineReservations === "—" || upcomingReservations === "—"
      ? "—"
      : String(Number(onlineReservations) + Number(upcomingReservations));
  elements.accountSnapshotTime.textContent = data?.snapshot?.fetchedAt
    ? `账号内容更新于 ${formatDateTime(data.snapshot.fetchedAt)}`
    : "尚未读取账号内容";
  elements.accountSyncLastTime.textContent = sync.lastCompletedAt
    ? formatRelativeTime(sync.lastCompletedAt)
    : "尚未同步";
  elements.accountSyncMessage.textContent = accountSyncMessage(data);
  elements.accountSyncState.dataset.state =
    sync.running
      ? "running"
      : sync.lastResult || "idle";
  renderAccountSyncDetails(sync);
  updateAccountControls();
}

function renderAccountState() {
  if (appState.account.data?.authenticated) {
    renderAccountProfile();
  } else {
    elements.accountLoginView.hidden = false;
    elements.accountProfileView.hidden = true;
    setAccountLoginMethod(appState.account.loginMethod);
    updateAccountControls();
  }
  renderSettingsAccount();
}

function updateAccountControls() {
  const authenticated = Boolean(appState.account.data?.authenticated);
  const busy = appState.account.busy;
  const syncing = appState.account.syncing;
  const smsBusy = appState.account.smsBusy;
  const qrBusy = accountLoginMethodIsBusy("qr");
  elements.accountRefresh.hidden = !authenticated;
  elements.accountLogout.hidden = !authenticated;
  elements.accountRefresh.disabled = !authenticated || busy || syncing;
  elements.accountLogout.disabled = !authenticated || busy || syncing;
  elements.accountLoginRetry.disabled = qrBusy;
  elements.accountSmsCountryCode.disabled = smsBusy;
  elements.accountSmsMobile.disabled = smsBusy;
  elements.accountSmsCode.disabled = smsBusy;
  elements.accountSmsSendCode.disabled =
    smsBusy ||
    appState.account.smsRetryAfterSeconds > 0 ||
    appState.account.smsQrFallbackRequired;
  elements.accountSmsSubmit.disabled =
    smsBusy ||
    !appState.account.smsLoginId ||
    appState.account.smsStatus !== "pending_verify";
  elements.accountSmsForm.setAttribute(
    "aria-busy",
    String(smsBusy || appState.account.smsStatus === "profile_loading"),
  );
  elements.settingsAccountLogin.hidden = authenticated;
  elements.settingsAccountLogin.disabled = busy;
  elements.settingsAccountSync.hidden = !authenticated;
  elements.settingsAccountSync.disabled =
    !authenticated || busy || syncing;
  elements.settingsAccountLogout.hidden = !authenticated;
  elements.settingsAccountLogout.disabled =
    !authenticated || busy || syncing;
}

function setSmsBusy(busy) {
  appState.account.smsBusy = busy;
  updateAccountControls();
}

function applySmsLoginStatus(login) {
  appState.account.smsStatus = login.status || "pending_code";
  if (login.loginId) {
    appState.account.smsLoginId = String(login.loginId);
  }
  if (Number.isFinite(Number(login.retryAfterSeconds))) {
    appState.account.smsRetryAfterSeconds = Math.max(
      0,
      Number(login.retryAfterSeconds),
    );
  }
  updateAccountControls();
}

async function sendAccountSmsCode() {
  if (appState.account.smsBusy) {
    return;
  }
  const validation = validateSmsMobileInput();
  if (!validation.valid) {
    elements.accountSmsLoginStatus.textContent = validation.message;
    elements.accountSmsMobile.focus({ preventScroll: true });
    return;
  }

  const run = newAccountRun();
  const existingLoginId = appState.account.smsLoginId;
  const canResend =
    Boolean(existingLoginId) &&
    ["pending_code", "pending_verify"].includes(
      appState.account.smsStatus,
    );
  setSmsBusy(true);
  setButtonBusy(elements.accountSmsSendCode, true, "发送中…");
  elements.accountSmsLoginStatus.textContent = "正在向红果申请短信验证码…";
  try {
    let loginId = canResend ? existingLoginId : "";
    if (!canResend && existingLoginId) {
      cancelAccountSmsLoginSession(existingLoginId);
      appState.account.smsLoginId = "";
    }
    if (!loginId) {
      const session = await requestJson("/api/account/sms-login", {
        method: "POST",
        body: JSON.stringify({
          countryCode: validation.countryCode,
          mobile: validation.mobile,
        }),
        signal: run.controller.signal,
        timeoutMs: ACCOUNT_STATUS_TIMEOUT_MS,
      });
      loginId = String(session.login?.loginId || "");
      if (!loginId) {
        throw new Error("短信登录会话创建失败，请稍后重试。");
      }
      appState.account.smsLoginId = loginId;
      appState.account.smsStatus = "pending_code";
    }

    const payload = await requestJson(
      `/api/account/sms-login/${encodeURIComponent(loginId)}/send-code`,
      {
        method: "POST",
        body: "{}",
        signal: run.controller.signal,
        timeoutMs: ACCOUNT_STATUS_TIMEOUT_MS,
      },
    );
    if (!accountRunIsCurrent(run.generation)) {
      cancelAccountSmsLoginSession(loginId);
      return;
    }
    applySmsLoginStatus(payload.login || {});
    startSmsCountdown(
      payload.login?.retryAfterSeconds ??
        ACCOUNT_SMS_DEFAULT_RETRY_SECONDS,
    );
    elements.accountSmsLoginStatus.textContent =
      payload.login?.message || "验证码已发送，请查看手机短信。";
    elements.accountSmsCode.focus({ preventScroll: true });
  } catch (error) {
    if (isAccountRequestAbort(error) || !accountRunIsCurrent(run.generation)) {
      return;
    }
    if (error.code === "ACCOUNT_SMS_CODE_RATE_LIMITED") {
      const retryAfterSeconds = Math.max(
        1,
        Number(error.retryAfterSeconds) ||
          ACCOUNT_SMS_DEFAULT_RETRY_SECONDS,
      );
      startSmsCountdown(retryAfterSeconds);
    }
    if (error.code === "ACCOUNT_SMS_VERIFICATION_REQUIRED") {
      showSmsLoginFailure(error.message, { offerQr: true });
    } else {
      appState.account.smsStatus =
        appState.account.smsLoginId &&
        ["pending_code", "pending_verify"].includes(
          appState.account.smsStatus,
        )
          ? appState.account.smsStatus
          : "failed";
      elements.accountSmsLoginStatus.textContent = error.message;
      setAccountFeedback(error.message);
    }
  } finally {
    setButtonBusy(elements.accountSmsSendCode, false);
    setSmsBusy(false);
    if (appState.account.smsRetryAfterSeconds > 0) {
      updateSmsCountdown();
    }
  }
}

function scheduleSmsLoginPoll(
  generation,
  controller,
  delay = ACCOUNT_POLL_INTERVAL_MS,
) {
  clearSmsPollTimer();
  if (!accountRunIsCurrent(generation) || !appState.account.smsLoginId) {
    return;
  }
  appState.account.smsPollTimer = window.setTimeout(() => {
    appState.account.smsPollTimer = null;
    void pollSmsLogin(generation, controller);
  }, delay);
}

async function pollSmsLogin(generation, controller) {
  const loginId = appState.account.smsLoginId;
  if (
    !loginId ||
    !accountRunIsCurrent(generation) ||
    controller.signal.aborted
  ) {
    return;
  }
  try {
    const payload = await requestJson(
      `/api/account/sms-login/${encodeURIComponent(loginId)}`,
      {
        method: "GET",
        signal: controller.signal,
        timeoutMs: ACCOUNT_STATUS_TIMEOUT_MS,
      },
    );
    if (!accountRunIsCurrent(generation)) {
      return;
    }
    const login = payload.login || {};
    applySmsLoginStatus(login);
    if (login.status === "profile_loading") {
      elements.accountSmsLoginStatus.textContent =
        "登录成功，正在读取账号资料…";
      elements.accountSmsSubmit.disabled = true;
      scheduleSmsLoginPoll(generation, controller);
      return;
    }
    if (login.status === "succeeded") {
      appState.account.smsLoginId = "";
      clearSmsPollTimer();
      clearSmsCountdownTimer();
      elements.accountSmsLoginStatus.textContent =
        "登录成功，正在读取账号收藏和预约…";
      const status = await loadAccountStatus({
        generation,
        controller,
        startLoginWhenSignedOut: false,
      });
      if (status && accountRunIsCurrent(generation)) {
        await syncAccount({ generation, controller, automatic: true });
      }
      return;
    }
    if (login.status === "expired") {
      showSmsLoginFailure("短信登录已过期，请重新获取验证码。");
      setAccountFeedback("短信登录已过期，请重新获取验证码。");
      return;
    }
    if (login.status === "failed") {
      const message = login.error || "验证码登录失败，请重新获取验证码。";
      showSmsLoginFailure(message);
      setAccountFeedback(message);
      return;
    }
    scheduleSmsLoginPoll(generation, controller);
  } catch (error) {
    if (isAccountRequestAbort(error) || !accountRunIsCurrent(generation)) {
      return;
    }
    showSmsLoginFailure(error.message || "查询验证码登录状态失败。");
    setAccountFeedback(error.message);
  }
}

async function verifyAccountSmsCode() {
  if (appState.account.smsBusy) {
    return;
  }
  const loginId = appState.account.smsLoginId;
  const code = elements.accountSmsCode.value.trim();
  setFieldError(elements.accountSmsCode, false);
  if (!loginId) {
    elements.accountSmsLoginStatus.textContent =
      "请先输入手机号并发送验证码。";
    elements.accountSmsMobile.focus({ preventScroll: true });
    return;
  }
  if (!/^\d{4,8}$/.test(code)) {
    setFieldError(elements.accountSmsCode, true);
    elements.accountSmsLoginStatus.textContent =
      "请输入 4 至 8 位数字短信验证码。";
    elements.accountSmsCode.focus({ preventScroll: true });
    return;
  }

  const generation = appState.account.requestGeneration;
  const controller = appState.account.controller;
  setSmsBusy(true);
  setButtonBusy(elements.accountSmsSubmit, true, "登录中…");
  elements.accountSmsLoginStatus.textContent = "正在验证短信验证码…";
  try {
    const payload = await requestJson(
      `/api/account/sms-login/${encodeURIComponent(loginId)}/verify`,
      {
        method: "POST",
        body: JSON.stringify({ code }),
        signal: controller.signal,
        timeoutMs: ACCOUNT_STATUS_TIMEOUT_MS,
      },
    );
    if (!accountRunIsCurrent(generation)) {
      return;
    }
    applySmsLoginStatus(payload.login || {});
    elements.accountSmsCode.value = "";
    elements.accountSmsLoginStatus.textContent =
      "验证成功，正在读取账号资料…";
    scheduleSmsLoginPoll(generation, controller, 500);
  } catch (error) {
    if (isAccountRequestAbort(error) || !accountRunIsCurrent(generation)) {
      return;
    }
    const terminal =
      error.code === "ACCOUNT_SMS_CODE_ATTEMPTS_EXCEEDED" ||
      error.code === "ACCOUNT_SMS_LOGIN_NOT_FOUND" ||
      error.code === "ACCOUNT_SMS_VERIFICATION_REQUIRED";
    if (terminal) {
      showSmsLoginFailure(error.message, {
        offerQr: error.code === "ACCOUNT_SMS_VERIFICATION_REQUIRED",
      });
    } else {
      setFieldError(elements.accountSmsCode, true);
      elements.accountSmsLoginStatus.textContent = error.message;
      elements.accountSmsCode.focus({ preventScroll: true });
    }
    if (error.code !== "ACCOUNT_SMS_VERIFICATION_REQUIRED") {
      setAccountFeedback(error.message);
    }
  } finally {
    setButtonBusy(elements.accountSmsSubmit, false);
    setSmsBusy(false);
  }
}

function renderSettingsAccount() {
  const data = appState.account.data;
  const sync = appState.account.sync || {};
  const authenticated = Boolean(data?.authenticated);
  const name =
    data?.profile?.name || data?.snapshot?.profile?.name || "未登录";
  const favorites = accountSnapshotCount(data?.snapshot, "favorites");
  const onlineReservations = accountSnapshotCount(
    data?.snapshot,
    "reservationsOnline",
  );
  const upcomingReservations = accountSnapshotCount(
    data?.snapshot,
    "reservationsUpcoming",
  );
  elements.settingsAccountName.textContent = name;
  elements.settingsAccountDescription.textContent = authenticated
    ? "收藏、预约和“我的追更”会双向同步。观看历史不会读取。"
    : "登录后可读取收藏和预约，并与“我的追更”双向同步。";
  elements.settingsAccountSnapshotTime.textContent = !authenticated
    ? "登录后显示账号内容更新时间"
    : data?.snapshot?.fetchedAt
      ? `账号内容更新于 ${formatDateTime(data.snapshot.fetchedAt)}`
      : "尚未读取账号内容";
  elements.settingsAccountSummary.hidden = !authenticated;
  elements.settingsAccountFavoriteCount.textContent = authenticated
    ? favorites
    : "—";
  elements.settingsAccountReservationCount.textContent =
    authenticated &&
    onlineReservations !== "—" &&
    upcomingReservations !== "—"
      ? String(Number(onlineReservations) + Number(upcomingReservations))
      : "—";
  elements.settingsAccountLastTime.textContent = sync.lastCompletedAt
    ? formatRelativeTime(sync.lastCompletedAt)
    : "尚未同步";
  elements.settingsAccountStatusTitle.textContent = authenticated
    ? sync.running
      ? "正在同步"
      : "双向同步"
    : "账号同步";
  elements.settingsAccountStatusSummary.textContent = authenticated
    ? accountSyncMessage(data)
    : data?.issue || "尚未登录红果账号。";
  elements.settingsAccountStatus.dataset.state = sync.running
    ? "running"
    : sync.lastResult || (authenticated ? "idle" : "signed-out");
  elements.settingsAccountSyncDetailsPanel.hidden = !authenticated;
  renderAccountSyncDetails(sync);
  updateAccountControls();
}

async function loadAccountStatus({
  generation,
  controller,
  startLoginWhenSignedOut = true,
} = {}) {
  setAccountBusy(true);
  try {
    const payload = await requestJson("/api/account/status", {
      method: "GET",
      signal: controller?.signal,
      timeoutMs: ACCOUNT_STATUS_TIMEOUT_MS,
    });
    if (!accountRunIsCurrent(generation)) {
      return null;
    }
    appState.account.data = payload.account || {
      authenticated: false,
      profile: null,
      snapshot: null,
    };
    appState.account.sync = payload.sync || {};
    renderAccountState();
    if (!appState.account.data.authenticated && startLoginWhenSignedOut) {
      await beginAccountLogin({ generation, controller });
    }
    return payload;
  } catch (error) {
    if (isAccountRequestAbort(error) || !accountRunIsCurrent(generation)) {
      return null;
    }
    showAccountLoginFailure(error.message, {
      title: "账号信息读取失败",
      retryLabel: "重新登录",
    });
    setAccountFeedback(error.message);
    return null;
  } finally {
    if (accountRunIsCurrent(generation)) {
      setAccountBusy(false);
    }
  }
}

function restartAccountQrLogin() {
  const run = newAccountRun();
  void beginAccountLogin(run);
}

function scheduleAccountLoginCreationRetry(generation, controller) {
  clearAccountLoginRetryTimer();
  if (
    !accountRunIsCurrent(generation) ||
    appState.account.loginMethod !== "qr" ||
    controller.signal.aborted
  ) {
    return;
  }
  appState.account.loginRetryTimer = window.setTimeout(() => {
    appState.account.loginRetryTimer = null;
    void beginAccountLogin({
      generation,
      controller,
      autoRetry: false,
    });
  }, ACCOUNT_LOGIN_RETRY_DELAY_MS);
}

async function beginAccountLogin({
  generation,
  controller,
  autoRetry = true,
}) {
  if (
    !accountRunIsCurrent(generation) ||
    appState.account.loginMethod !== "qr" ||
    controller.signal.aborted
  ) {
    return;
  }
  clearAccountLoginRetryTimer();
  const ownsBusyState = !appState.account.busy;
  if (ownsBusyState) {
    setAccountBusy(true);
  }
  const previousLoginId = appState.account.loginId;
  appState.account.loginId = "";
  cancelAccountLoginSession(previousLoginId);
  clearAccountPollTimer();
  showAccountLoginPending("正在生成登录二维码…");
  try {
    const payload = await requestJson("/api/account/login", {
      method: "POST",
      signal: controller.signal,
      timeoutMs: ACCOUNT_STATUS_TIMEOUT_MS,
    });
    if (
      !accountRunIsCurrent(generation) ||
      appState.account.loginMethod !== "qr"
    ) {
      return;
    }
    const login = payload.login || {};
    if (!login.loginId) {
      throw new Error("红果登录二维码未生成，请重试。");
    }
    const loginId = String(login.loginId);
    appState.account.loginId = loginId;
    if (
      !accountRunIsCurrent(generation) ||
      appState.account.loginMethod !== "qr"
    ) {
      cancelAccountLoginSession(loginId);
      appState.account.loginId = "";
      return;
    }
    appState.account.loginExpiresAt = login.expiresAt || "";
    appState.account.loginStatus = "pending";
    appState.account.pollFailures = 0;
    resetAccountQr();
    elements.accountQrPlaceholderText.textContent = "正在加载登录二维码…";
    elements.accountLoginStatus.textContent =
      "请使用红果短剧 App 扫码，并在手机上确认登录。";
    setAccountQrExpiry(appState.account.loginExpiresAt);
    let qrImageAttempt = 0;
    const loadAccountQrImage = () => {
      if (!accountQrPollIsCurrent(generation, loginId)) {
        return;
      }
      const retryQuery = qrImageAttempt
        ? `?retry=${qrImageAttempt}`
        : "";
      elements.accountQrImage.src =
        `/api/account/login/${encodeURIComponent(loginId)}/qrcode${retryQuery}`;
    };
    elements.accountQrImage.onload = () => {
      if (!accountQrPollIsCurrent(generation, loginId)) {
        return;
      }
      clearAccountQrImageRetryTimer();
      elements.accountQrImage.hidden = false;
      elements.accountQrPlaceholder.hidden = true;
      if (appState.account.loginStatus === "pending") {
        elements.accountLoginStatus.textContent =
          "二维码已就绪，请使用红果短剧 App 扫码并在手机上确认。";
      }
    };
    elements.accountQrImage.onerror = () => {
      if (!accountQrPollIsCurrent(generation, loginId)) {
        return;
      }
      qrImageAttempt += 1;
      if (qrImageAttempt <= 1) {
        elements.accountQrPlaceholderText.textContent =
          "二维码图片加载失败，正在重试…";
        elements.accountLoginStatus.textContent =
          "网络暂时不稳定，正在重新加载二维码…";
        clearAccountQrImageRetryTimer();
        appState.account.qrImageRetryTimer = window.setTimeout(() => {
          appState.account.qrImageRetryTimer = null;
          loadAccountQrImage();
        }, ACCOUNT_QR_IMAGE_RETRY_DELAY_MS);
        return;
      }
      showAccountLoginFailure("登录二维码加载失败，请重新生成。");
    };
    loadAccountQrImage();
    scheduleAccountLoginPoll(generation, controller, 1_200);
  } catch (error) {
    if (
      isAccountRequestAbort(error) ||
      !accountRunIsCurrent(generation) ||
      appState.account.loginMethod !== "qr"
    ) {
      return;
    }
    const message =
      error.message || "登录二维码生成失败，请稍后重试。";
    const retryable =
      !error.status ||
      error.code === "REQUEST_TIMEOUT" ||
      Number(error.status) >= 500;
    showAccountLoginFailure(message);
    setAccountFeedback(message);
    if (autoRetry && retryable) {
      elements.accountLoginStatus.textContent =
        "二维码生成失败，正在自动重试…";
      scheduleAccountLoginCreationRetry(generation, controller);
    }
  } finally {
    if (ownsBusyState && accountRunIsCurrent(generation)) {
      setAccountBusy(false);
    }
  }
}

function scheduleAccountLoginPoll(
  generation,
  controller,
  delay = ACCOUNT_POLL_INTERVAL_MS,
) {
  clearAccountPollTimer();
  if (
    !accountRunIsCurrent(generation) ||
    !appState.account.loginId
  ) {
    return;
  }
  appState.account.pollTimer = window.setTimeout(() => {
    appState.account.pollTimer = null;
    void pollAccountLogin(generation, controller);
  }, delay);
}

async function pollAccountLogin(generation, controller) {
  const loginId = appState.account.loginId;
  if (
    !loginId ||
    !accountQrPollIsCurrent(generation, loginId) ||
    controller.signal.aborted
  ) {
    return;
  }
  const previousLoginStatus = appState.account.loginStatus;
  try {
    const payload = await requestJson(
      `/api/account/login/${encodeURIComponent(loginId)}`,
      {
        method: "GET",
        signal: controller.signal,
        timeoutMs: ACCOUNT_STATUS_TIMEOUT_MS,
      },
    );
    if (!accountQrPollIsCurrent(generation, loginId)) {
      return;
    }
    appState.account.pollFailures = 0;
    const login = payload.login || {};
    const loginStatus = String(login.status || "pending");
    appState.account.loginStatus = loginStatus;
    appState.account.loginExpiresAt =
      login.expiresAt || appState.account.loginExpiresAt;
    setAccountQrExpiry(appState.account.loginExpiresAt);
    if (loginStatus === "profile_loading") {
      elements.accountQrImage.hidden = true;
      elements.accountQrPlaceholder.hidden = false;
      elements.accountQrSpinner.hidden = false;
      elements.accountQrPlaceholderText.textContent =
        "登录已确认，正在读取账号资料…";
      elements.accountLoginStatus.textContent =
        "登录已确认，正在读取账号资料…";
      if (appState.account.loginMethod === "sms") {
        elements.accountSmsLoginStatus.textContent =
          "登录已确认，正在读取账号资料…";
      }
      scheduleAccountLoginPoll(generation, controller);
      return;
    }
    if (loginStatus === "succeeded") {
      appState.account.loginId = "";
      clearAccountPollTimer();
      elements.accountLoginStatus.textContent =
        "登录成功，正在读取账号收藏和预约…";
      const status = await loadAccountStatus({
        generation,
        controller,
        startLoginWhenSignedOut: false,
      });
      if (status && accountRunIsCurrent(generation)) {
        await syncAccount({ generation, controller, automatic: true });
      }
      return;
    }
    if (loginStatus === "expired" || loginStatus === "5") {
      showAccountLoginExpired("二维码已失效，请重新获取。");
      setAccountFeedback("红果登录二维码已失效。");
      return;
    }
    if (loginStatus === "failed") {
      const message =
        login.error || "扫码登录失败，请重新获取二维码。";
      const initializationFailed =
        previousLoginStatus === "profile_loading" ||
        /设备注册|账号资料|登录态|登录成功/u.test(message);
      showAccountLoginFailure(message, {
        title: initializationFailed ? "账号初始化失败" : "登录确认失败",
        retryLabel: "重新登录",
      });
      setAccountFeedback(message);
      return;
    }
    if (loginStatus === "2" || loginStatus === "scanned") {
      elements.accountLoginStatus.textContent =
        "已扫码，请在红果短剧 App 中确认登录。";
    } else {
      elements.accountLoginStatus.textContent =
        "二维码已就绪，请在红果短剧 App 中扫码并确认。";
    }
    scheduleAccountLoginPoll(generation, controller);
  } catch (error) {
    if (
      isAccountRequestAbort(error) ||
      !accountQrPollIsCurrent(generation, loginId)
    ) {
      return;
    }
    const retryable = !error.status || error.code === "REQUEST_TIMEOUT";
    appState.account.pollFailures += 1;
    if (retryable && appState.account.pollFailures < 3) {
      elements.accountLoginStatus.textContent =
        "网络暂时不稳定，正在重新查询登录状态…";
      scheduleAccountLoginPoll(
        generation,
        controller,
        ACCOUNT_POLL_INTERVAL_MS + 1_000,
      );
      return;
    }
    const initializationFailed =
      previousLoginStatus === "profile_loading" ||
      /设备注册|账号资料|登录态|登录成功/u.test(error.message || "");
    showAccountLoginFailure(
      error.message || "查询扫码状态失败，请重新登录。",
      {
        title: initializationFailed ? "账号初始化失败" : "登录状态查询失败",
        retryLabel: "重新登录",
      },
    );
    setAccountFeedback(error.message);
  }
}

async function syncAccount({
  generation = appState.account.requestGeneration,
  controller = appState.account.controller,
  automatic = false,
} = {}) {
  if (
    appState.account.syncing ||
    !appState.account.data?.authenticated ||
    !accountRunIsCurrent(generation)
  ) {
    return null;
  }
  appState.account.syncing = true;
  appState.account.sync = {
    ...appState.account.sync,
    running: true,
  };
  setAccountBusy(true);
  setButtonBusy(elements.accountRefresh, true, "同步中…");
  setButtonBusy(elements.settingsAccountSync, true, "同步中…");
  setAccountFeedback(
    automatic ? "登录成功，正在同步账号内容…" : "正在双向同步账号内容…",
    "success",
  );
  renderAccountState();
  const progressTracker = startOperationProgressTracking({
    key: "accountSync",
    statusPath: "/api/account/sync/status",
    containers: [
      elements.accountSyncTaskProgress,
      elements.settingsAccountSyncTaskProgress,
    ],
    initialProgress: {
      overall: {
        label: "账号同步进度",
        current: 0,
        total: 6,
      },
      stage: {
        label: "正在提交账号同步任务",
        current: null,
        total: null,
      },
    },
    runningStatusText: automatic ? "登录同步中" : "同步中",
    successStatusText: "同步完成",
    errorStatusText: "同步失败",
    runningDetail: automatic
      ? "登录成功，正在读取账号收藏、预约和本地追更。"
      : "正在读取账号与本地记录，并计算双方需要新增或删除的项目。",
  });
  try {
    const payload = await requestJson("/api/account/sync", {
      method: "POST",
      body: JSON.stringify({
        trigger: automatic ? "login" : "manual",
      }),
      signal: controller?.signal,
      timeoutMs: ACCOUNT_SYNC_TIMEOUT_MS,
    });
    if (!accountRunIsCurrent(generation)) {
      return null;
    }
    appState.account.data = payload.account || appState.account.data;
    appState.account.sync = payload.sync || appState.account.sync;
    renderAccountState();
    const message = payload.message || "账号同步完成。";
    const hasError = payload.result?.result === "error";
    if (hasError) {
      await progressTracker.fail(new Error(message));
    } else {
      await progressTracker.complete({ message });
    }
    setAccountFeedback(message, hasError ? "error" : "success");
    showToast(message, hasError ? "error" : "success");
    await loadDashboard({ silent: true });
    return payload;
  } catch (error) {
    if (isAccountRequestAbort(error) || !accountRunIsCurrent(generation)) {
      return null;
    }
    appState.account.sync = {
      ...appState.account.sync,
      running: false,
      lastResult: "error",
      lastError: error.message,
    };
    renderAccountState();
    await progressTracker.fail(error);
    setAccountFeedback(error.message);
    showToast(error.message, "error");
    return null;
  } finally {
    progressTracker.stop();
    if (accountRunIsCurrent(generation)) {
      appState.account.syncing = false;
      setButtonBusy(elements.accountRefresh, false);
      setButtonBusy(elements.settingsAccountSync, false);
      setAccountBusy(false);
      renderAccountState();
    }
  }
}

async function logoutAccount() {
  if (
    appState.account.busy ||
    appState.account.syncing ||
    !appState.account.data?.authenticated
  ) {
    return;
  }
  if (
    !window.confirm(
      "退出后将停止账号同步，已同步到账号的收藏和预约不会被删除。确定退出登录吗？",
    )
  ) {
    return;
  }
  const generation = appState.account.requestGeneration;
  const controller = appState.account.controller;
  setAccountBusy(true);
  setButtonBusy(elements.accountLogout, true, "退出中…");
  setButtonBusy(elements.settingsAccountLogout, true, "退出中…");
  try {
    const payload = await requestJson("/api/account/logout", {
      method: "POST",
      signal: controller.signal,
      timeoutMs: ACCOUNT_STATUS_TIMEOUT_MS,
    });
    if (!accountRunIsCurrent(generation)) {
      return;
    }
    appState.account.data = payload.account || {
      authenticated: false,
      profile: null,
      snapshot: null,
    };
    appState.account.sync = {};
    clearAccountPollTimer();
    cancelAccountLoginSession(appState.account.loginId);
    appState.account.loginId = "";
    resetAccountQr();
    renderAccountState();
    setAccountFeedback(payload.message || "已退出红果账号。", "success");
    showToast(payload.message || "已退出红果账号。");
  } catch (error) {
    if (isAccountRequestAbort(error) || !accountRunIsCurrent(generation)) {
      return;
    }
    setAccountFeedback(error.message);
    showToast(error.message, "error");
  } finally {
    if (accountRunIsCurrent(generation)) {
      setButtonBusy(elements.accountLogout, false);
      setButtonBusy(elements.settingsAccountLogout, false);
      setAccountBusy(false);
      renderAccountState();
    }
  }
}

async function openAccountDialog({
  startLoginWhenSignedOut = false,
} = {}) {
  if (elements.accountDialog.open) {
    return;
  }
  appState.account.returnFocus = document.activeElement;
  const run = newAccountRun();
  appState.account.loginId = "";
  appState.account.loginStatus = "idle";
  appState.account.pollFailures = 0;
  appState.account.data = null;
  appState.account.sync = null;
  appState.account.busy = false;
  appState.account.syncing = false;
  appState.account.loginMethod = "qr";
  resetAccountSms({ clearInputs: true });
  setAccountLoginMethod("qr");
  setAccountFeedback();
  showAccountLoginPending("正在读取红果登录状态…");
  openDialog(elements.accountDialog);
  await loadAccountStatus({
    ...run,
    startLoginWhenSignedOut: startLoginWhenSignedOut,
  });
}

async function openAccountLoginFromSettings() {
  await openAccountDialog({ startLoginWhenSignedOut: true });
}

async function syncAccountFromSettings() {
  if (!appState.account.data?.authenticated) {
    await openAccountLoginFromSettings();
    return;
  }
  await syncAccount();
}

elements.openAccountImport.addEventListener("click", () => {
  void (async () => {
    await openAccountDialog({ startLoginWhenSignedOut: true });
    if (appState.account.data?.authenticated) {
      await syncAccount();
    }
  })();
});

elements.accountDialog.addEventListener("close", () => {
  const returnFocus = appState.account.returnFocus;
  appState.account.returnFocus = null;
  stopOperationProgressTracking("accountSync");
  resetTaskProgress([
    elements.accountSyncTaskProgress,
    elements.settingsAccountSyncTaskProgress,
  ]);
  const loginId = appState.account.loginId;
  const smsLoginId = appState.account.smsLoginId;
  resetAccountQrLoginState();
  appState.account.smsLoginId = "";
  clearSmsPollTimer();
  clearSmsCountdownTimer();
  appState.account.requestGeneration += 1;
  appState.account.controller?.abort();
  appState.account.controller = null;
  cancelAccountLoginSession(loginId);
  cancelAccountSmsLoginSession(smsLoginId);
  resetAccountQr();
  resetAccountSms({ clearInputs: true });
  requestAnimationFrame(() => {
    (returnFocus || elements.openAccountImport)?.focus({
      preventScroll: true,
    });
  });
});

elements.accountLoginRetry.addEventListener("click", () => {
  restartAccountQrLogin();
});

elements.accountLoginTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    switchAccountLoginMethod(tab.dataset.accountLoginMethod);
  });
  tab.addEventListener("keydown", (event) => {
    let nextIndex = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % elements.accountLoginTabs.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex =
        (index - 1 + elements.accountLoginTabs.length) %
        elements.accountLoginTabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = elements.accountLoginTabs.length - 1;
    }
    if (nextIndex === null) {
      return;
    }
    event.preventDefault();
    switchAccountLoginMethod(
      elements.accountLoginTabs[nextIndex].dataset.accountLoginMethod,
      { focus: true },
    );
  });
});

elements.accountSmsSendCode.addEventListener("click", () => {
  void sendAccountSmsCode();
});

elements.accountSmsUseQr.addEventListener("click", () => {
  switchAccountLoginMethod("qr", { focus: true });
});

elements.accountSmsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  void verifyAccountSmsCode();
});

elements.accountSmsMobile.addEventListener("input", () => {
  setFieldError(elements.accountSmsMobile, false);
  setAccountFeedback();
});

elements.accountSmsCode.addEventListener("input", () => {
  elements.accountSmsCode.value = elements.accountSmsCode.value
    .replace(/\D/g, "")
    .slice(0, 8);
  setFieldError(elements.accountSmsCode, false);
  setAccountFeedback();
});

elements.accountSmsForm.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.target === elements.accountSmsMobile) {
    event.preventDefault();
    void sendAccountSmsCode();
  }
});

elements.accountRefresh.addEventListener("click", () => {
  void syncAccount();
});

elements.accountLogout.addEventListener("click", () => {
  void logoutAccount();
});

elements.settingsAccountLogin.addEventListener("click", () => {
  void openAccountLoginFromSettings();
});

elements.settingsAccountSync.addEventListener("click", () => {
  void syncAccountFromSettings();
});

elements.settingsAccountLogout.addEventListener("click", () => {
  void logoutAccount();
});

function selectedSubscription() {
  return appState.dashboard?.subscriptions?.find(
    (subscription) => subscription.id === appState.activeSubscriptionId,
  );
}

elements.openAddDialog.addEventListener("click", () => {
  appState.addDialogReturnFocus = document.activeElement;
  resetSeriesSearch({ clearInput: true });
  openDialog(elements.addDialog);
  requestAnimationFrame(() => {
    elements.shareInput.focus({ preventScroll: true });
  });
});

elements.addDialog.addEventListener("close", () => {
  const returnFocus = appState.addDialogReturnFocus;
  appState.addDialogReturnFocus = null;
  resetSeriesSearch({ clearInput: true });
  requestAnimationFrame(() => {
    (returnFocus || elements.openAddDialog).focus({ preventScroll: true });
  });
});

elements.addForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const search = appState.seriesSearch;
  if (search.loading) {
    return;
  }
  const input = elements.shareInput.value.trim();
  setFieldError(elements.shareInput, false);
  setFormFeedback(elements.shareFeedback);
  if (!input) {
    setFieldError(elements.shareInput, true);
    setFormFeedback(
      elements.shareFeedback,
      "请先输入剧名、粘贴分享链接或剧集 ID。",
    );
    elements.shareInput.focus();
    return;
  }
  const selected = currentSeriesSearchSelection();
  if (!selected && !isDirectSeriesInput(input)) {
    const results = await searchSeriesByName(input, { explicit: true });
    if (!results.length) {
      elements.shareInput.focus();
    }
    return;
  }

  setButtonBusy(elements.addSubmit, true, "正在读取详情…");
  setPageBusy(true);
  let payload = null;
  try {
    payload = await requestJson("/api/subscriptions", {
      method: "POST",
      body: JSON.stringify({ input: selected?.seriesId || input }),
      timeoutMs: LONG_ACTION_TIMEOUT_MS,
    });
  } catch (error) {
    setFieldError(elements.shareInput, true);
    setFormFeedback(elements.shareFeedback, error.message);
    elements.shareInput.focus();
  } finally {
    setButtonBusy(elements.addSubmit, false);
    setPageBusy(false);
  }
  if (payload) {
    resetSeriesSearch({ clearInput: true });
    closeDialog(elements.addDialog);
    showToast(payload.message);
    await loadDashboard({ silent: true });
  }
});

elements.shareInput.addEventListener("input", () => {
  const query = elements.shareInput.value.trim();
  const search = appState.seriesSearch;
  resetSeriesSearch();
  if (!query || isDirectSeriesInput(query)) {
    return;
  }
  search.timer = setTimeout(() => {
    search.timer = null;
    if (elements.shareInput.value.trim() !== query) {
      return;
    }
    void searchSeriesByName(query);
  }, SERIES_SEARCH_DELAY_MS);
});

elements.shareInput.addEventListener("keydown", (event) => {
  if (event.isComposing || event.keyCode === 229) {
    return;
  }
  const search = appState.seriesSearch;
  const optionsCount = search.results.length;

  if (event.key === "Escape") {
    if (search.open || search.loading) {
      event.preventDefault();
      cancelSeriesSearchRequest();
      hideSeriesSearchPanel();
      search.activeIndex = -1;
      elements.shareInput.removeAttribute("aria-activedescendant");
    }
    return;
  }

  if (event.key === "Tab") {
    if (search.open) {
      cancelSeriesSearchRequest();
      hideSeriesSearchPanel();
    }
    return;
  }

  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    if (!optionsCount) {
      const query = elements.shareInput.value.trim();
      if (query && !search.loading && !isDirectSeriesInput(query)) {
        event.preventDefault();
        void searchSeriesByName(query, { explicit: true });
      }
      return;
    }
    event.preventDefault();
    if (!search.open) {
      setSeriesSearchExpanded(true);
    }
    const direction = event.key === "ArrowDown" ? 1 : -1;
    const nextIndex =
      search.activeIndex < 0
        ? direction > 0
          ? 0
          : optionsCount - 1
        : Math.max(
            0,
            Math.min(search.activeIndex + direction, optionsCount - 1),
          );
    setSeriesSearchActive(nextIndex);
    return;
  }

  if (event.key === "Enter" && search.loading) {
    event.preventDefault();
    return;
  }

  if (
    event.key === "Enter" &&
    search.open &&
    search.activeIndex >= 0 &&
    optionsCount
  ) {
    event.preventDefault();
    selectSeriesCandidate(search.activeIndex);
  }
});

elements.shareInput.addEventListener("focus", () => {
  const search = appState.seriesSearch;
  if (search.results.length && !search.selected) {
    setSeriesSearchExpanded(true);
  }
});

elements.shareInputClear.addEventListener("click", () => {
  resetSeriesSearch({ clearInput: true });
  elements.shareInput.focus({ preventScroll: true });
});

elements.seriesSearchList.addEventListener("mousedown", (event) => {
  if (event.target.closest("[data-series-search-index]")) {
    event.preventDefault();
  }
});

elements.seriesSearchList.addEventListener("click", (event) => {
  const option = event.target.closest("[data-series-search-index]");
  if (option) {
    selectSeriesCandidate(Number(option.dataset.seriesSearchIndex));
  }
});

elements.watchlistSearchInput.addEventListener("input", () => {
  const search = appState.watchlistSearch;
  search.query = elements.watchlistSearchInput.value;
  search.selectedId = null;
  search.activeIndex = -1;
  search.open = Boolean(normalizeWatchlistSearchValue(search.query));
  renderDashboard();
});

elements.watchlistSearchInput.addEventListener("focus", () => {
  const search = appState.watchlistSearch;
  if (
    normalizeWatchlistSearchValue(search.query) &&
    !search.open
  ) {
    setWatchlistSearchOpen(true);
  }
});

elements.watchlistSearchInput.addEventListener("keydown", (event) => {
  if (event.isComposing || event.keyCode === 229) {
    return;
  }
  const search = appState.watchlistSearch;
  const hasQuery = Boolean(normalizeWatchlistSearchValue(search.query));

  if (event.key === "Escape") {
    if (search.open) {
      event.preventDefault();
      search.activeIndex = -1;
      setWatchlistSearchOpen(false);
    }
    return;
  }

  if (event.key === "Tab") {
    if (search.open) {
      setWatchlistSearchOpen(false);
    }
    return;
  }

  if (
    (event.key === "ArrowDown" || event.key === "ArrowUp") &&
    hasQuery
  ) {
    event.preventDefault();
    if (!search.open) {
      setWatchlistSearchOpen(true);
    }
    if (!search.results.length) {
      return;
    }
    const direction = event.key === "ArrowDown" ? 1 : -1;
    const nextIndex =
      search.activeIndex < 0
        ? direction > 0
          ? 0
          : search.results.length - 1
        : search.activeIndex + direction;
    setWatchlistSearchActive(nextIndex, { scroll: true });
    return;
  }

  if (event.key === "Enter" && hasQuery && search.results.length) {
    event.preventDefault();
    selectWatchlistSearchCandidate(
      search.activeIndex >= 0 ? search.activeIndex : 0,
    );
  }
});

elements.watchlistSearchClear.addEventListener("click", () => {
  clearWatchlistSearch();
});

elements.watchlistSearchList.addEventListener("mousedown", (event) => {
  if (event.target.closest("[data-watchlist-search-index]")) {
    event.preventDefault();
  }
});

elements.watchlistSearchList.addEventListener("mouseover", (event) => {
  const option = event.target.closest("[data-watchlist-search-index]");
  if (option) {
    setWatchlistSearchActive(
      Number(option.dataset.watchlistSearchIndex),
    );
  }
});

elements.watchlistSearchList.addEventListener("click", (event) => {
  const option = event.target.closest("[data-watchlist-search-index]");
  if (option) {
    selectWatchlistSearchCandidate(
      Number(option.dataset.watchlistSearchIndex),
    );
  }
});

elements.watchlistUpdateFilter.addEventListener("click", () => {
  const hasUpdates = (appState.dashboard?.subscriptions || []).some(
    (subscription) => subscription.hasUnreadUpdate === true,
  );
  if (!hasUpdates && !appState.watchlistUpdateFilter) {
    return;
  }
  appState.watchlistUpdateFilter = !appState.watchlistUpdateFilter;
  renderDashboard({
    listMotion: appState.watchlistUpdateFilter ? "filter-on" : "filter-off",
  });
});

document.addEventListener("pointerdown", (event) => {
  const search = appState.seriesSearch;
  if (search.open && !elements.seriesSearchField.contains(event.target)) {
    cancelSeriesSearchRequest();
    hideSeriesSearchPanel();
  }
  const watchlistSearch = appState.watchlistSearch;
  if (
    watchlistSearch.open &&
    !elements.watchlistSearch.contains(event.target)
  ) {
    watchlistSearch.activeIndex = -1;
    setWatchlistSearchOpen(false);
  }
});

elements.subscriptionList.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) {
    return;
  }
  if (button.dataset.action === "load-more") {
    loadMoreSubscriptions();
    return;
  }
  if (button.dataset.action === "clear-watchlist-search") {
    clearWatchlistSearch();
    return;
  }
  if (button.dataset.action === "clear-watchlist-update-filter") {
    appState.watchlistUpdateFilter = false;
    renderDashboard({ listMotion: "filter-off" });
    return;
  }
  const row = button.closest("[data-subscription-id]");
  const subscriptionId = row?.dataset.subscriptionId;
  const subscription = appState.dashboard?.subscriptions?.find(
    (item) => item.id === subscriptionId,
  );
  if (!subscription) {
    return;
  }

  if (button.dataset.action === "toggle-details") {
    const nextExpanded = button.getAttribute("aria-expanded") !== "true";
    const details = document.getElementById(button.getAttribute("aria-controls"));
    button.setAttribute("aria-expanded", String(nextExpanded));
    if (nextExpanded) {
      appState.expandedSubscriptionIds.add(subscriptionId);
    } else {
      appState.expandedSubscriptionIds.delete(subscriptionId);
    }
    if (details) {
      if (nextExpanded) {
        revealSubscriptionDetails(details);
      } else {
        hideSubscriptionDetails(details);
      }
    }
    const toggleLabel = `${nextExpanded ? "收起" : "展开"}《${subscriptionDisplayTitle(
      subscription,
    )}》详情`;
    button.setAttribute("aria-label", toggleLabel);
    button.title = toggleLabel;
    return;
  }

  if (button.dataset.action === "check") {
    setCheckButtonBusy(button, true);
    setPageBusy(true);
    try {
      const payload = await requestJson(
        `/api/subscriptions/${encodeURIComponent(subscriptionId)}/check`,
        {
          method: "POST",
          body: "{}",
          timeoutMs: LONG_ACTION_TIMEOUT_MS,
        },
      );
      showToast(payload.message);
      await setCheckButtonBusy(button, false);
      await loadDashboard({ silent: true });
      focusSubscriptionAction(subscriptionId, "check");
    } catch (error) {
      showToast(error.message, "error");
    } finally {
      await setCheckButtonBusy(button, false);
      setPageBusy(false);
    }
    return;
  }

  if (button.dataset.action === "add-season") {
    appState.activeSubscriptionId = subscriptionId;
    elements.seasonContext.textContent = `当前追更：《${subscriptionDisplayTitle(
      subscription,
    )}》`;
    elements.seasonGroupId.textContent = subscription.seriesGroupId || "无";
    elements.seasonShareInput.value = "";
    setFieldError(elements.seasonShareInput, false);
    setFormFeedback(elements.seasonFeedback);
    openDialog(elements.seasonDialog);
    elements.seasonShareInput.focus();
    return;
  }

  if (button.dataset.action === "status") {
    appState.activeSubscriptionId = subscriptionId;
    elements.statusContext.textContent = `《${subscriptionDisplayTitle(
      subscription,
    )}》当前为 ${
      subscription.seriesStatus === "completed"
        ? "已完结"
        : subscription.seriesStatus === "updating"
          ? "更新中"
          : subscription.seriesStatus === "inactive"
            ? "已停更"
          : "状态未知"
    }，请选择新的检查状态。`;
    const selectedStatus = subscription.seriesStatusOverride || "auto";
    const selectedInput = elements.statusForm.querySelector(
      `input[name="seriesStatus"][value="${selectedStatus}"]`,
    );
    if (selectedInput) {
      selectedInput.checked = true;
    }
    setFormFeedback(elements.statusFeedback);
    openDialog(elements.statusDialog);
    selectedInput?.focus();
    return;
  }

  if (button.dataset.action === "watched") {
    const watched = button.dataset.watched === "true";
    setButtonBusy(button, true, watched ? "标记中…" : "恢复中…");
    let updated = false;
    try {
      const payload = await requestJson(
        `/api/subscriptions/${encodeURIComponent(subscriptionId)}/watched`,
        {
          method: "POST",
          body: JSON.stringify({ watched }),
        },
      );
      const currentSubscription = appState.dashboard?.subscriptions?.find(
        (item) => item.id === subscriptionId,
      );
      if (currentSubscription) {
        appState.dashboardRefresh.requestSequence++;
        currentSubscription.hasUnreadUpdate =
          payload.result?.hasUnreadUpdate === true;
        if (Object.hasOwn(payload.result || {}, "lastWatchedAt")) {
          currentSubscription.lastWatchedAt =
            payload.result.lastWatchedAt || null;
        }
        renderUpdateBadge(appState.dashboard.subscriptions.filter(item => item.hasUnreadUpdate), true);
        appState.dashboardRefresh.fingerprint =
          dashboardFingerprint(appState.dashboard);
        updated = updateWatchedButtonInPlace(
          subscriptionId,
          currentSubscription,
        );
      }
      showToast(payload.message);
    } catch (error) {
      showToast(error.message, "error");
    } finally {
      if (!updated) {
        setButtonBusy(button, false);
      }
    }
    return;
  }

  if (button.dataset.action === "tracking") {
    const paused = subscription.trackingPaused !== true;
    setButtonBusy(button, true, paused ? "停止中…" : "恢复中…");
    try {
      const payload = await requestJson(
        `/api/subscriptions/${encodeURIComponent(subscriptionId)}/tracking`,
        {
          method: "PATCH",
          body: JSON.stringify({ paused }),
        },
      );
      showToast(payload.message);
      await loadDashboard({ silent: true });
      focusSubscriptionAction(subscriptionId, "tracking");
    } catch (error) {
      showToast(error.message, "error");
      setButtonBusy(button, false);
    }
    return;
  }

  if (button.dataset.action === "reminder") {
    const nextMode = button.dataset.nextReminderMode;
    const busyLabel = {
      enabled: "开启中…",
      muted: "静音中…",
      disabled: "关闭中…",
    }[nextMode];
    setButtonBusy(button, true, busyLabel);
    try {
      const payload = await requestJson(
        `/api/subscriptions/${encodeURIComponent(subscriptionId)}/reminder`,
        {
          method: "POST",
          body: JSON.stringify({ mode: nextMode }),
        },
      );
      showToast(payload.message);
      await loadDashboard({ silent: true });
      focusSubscriptionAction(subscriptionId, "reminder");
    } catch (error) {
      showToast(error.message, "error");
      setButtonBusy(button, false);
    }
    return;
  }

  if (button.dataset.action === "delete") {
    appState.activeSubscriptionId = subscriptionId;
    elements.deleteContext.textContent = `《${subscriptionDisplayTitle(
      subscription,
    )}》及其 ${subscription.seasonCount} 个已确认季会从本机删除。已登录红果账号时，对应的收藏和预约也会移除；远端操作失败会自动重试。`;
    setFormFeedback(elements.deleteFeedback);
    openDialog(elements.deleteDialog);
    elements.deleteSubmit.focus();
  }
});

function clearBatchCheckPoll() {
  clearTimeout(appState.batchCheck.pollTimer);
  appState.batchCheck.pollTimer = null;
}

function setBatchCheckRunningUi() {
  setCheckButtonBusy(elements.checkAll, true);
  if (elements.checkIndicator.hidden) {
    elements.checkIndicator.hidden = false;
  }
  if (!appState.loading) {
    setPageBusy(true);
  }
  renderTaskProgress(
    elements.checkTaskProgress,
    appState.batchCheck.lastProgress || {
      overall: {
        label: "已检查系列",
        current: 0,
        total: null,
      },
      stage: {
        label: "等待后台开始检查",
        current: 0,
        total: 4,
      },
    },
    {
      state: "running",
      statusText: "检查中",
      detail:
        appState.batchCheck.lastProgress?.detail ||
        "检查任务已提交，正在等待后台返回进度。",
    },
  );
}

function finishBatchCheck(job, { announceResult = false } = {}) {
  clearBatchCheckPoll();
  appState.batchCheck.polling = false;
  appState.batchCheck.failures = 0;
  appState.batchCheck.announceResult = false;
  appState.batchCheck.jobId = "";
  setCheckButtonBusy(elements.checkAll, false);
  elements.checkIndicator.hidden = true;
  setPageBusy(false);
  if (!job && !appState.batchCheck.lastProgress) {
    resetTaskProgress(elements.checkTaskProgress);
  } else if (job) {
    const finalProgress =
      job.status === "success"
        ? completedTaskProgress(job.progress, "检查结果已保存")
        : job.progress;
    appState.batchCheck.lastProgress = finalProgress;
    renderTaskProgress(elements.checkTaskProgress, finalProgress, {
      state: job.status === "error" ? "error" : "success",
      statusText: job.status === "error" ? "检查失败" : "检查完成",
      detail: job.message || "",
    });
  } else {
    renderTaskProgress(
      elements.checkTaskProgress,
      appState.batchCheck.lastProgress,
      {
        state: "error",
        statusText: "检查失败",
        detail: "没有读取到检查任务状态，请稍后重试。",
      },
    );
  }
  if (announceResult && job?.message) {
    showToast(job.message, job.status === "error" ? "error" : "success");
  }
  if (job) {
    void loadDashboard({ silent: true });
  }
}

function scheduleBatchCheckPoll(delay = CHECK_STATUS_POLL_INTERVAL_MS) {
  clearBatchCheckPoll();
  appState.batchCheck.pollTimer = setTimeout(() => {
    appState.batchCheck.pollTimer = null;
    void pollBatchCheckStatus();
  }, Math.max(0, delay));
}

async function pollBatchCheckStatus() {
  if (appState.batchCheck.polling) {
    return;
  }
  appState.batchCheck.polling = true;
  try {
    const payload = await requestJson("/api/check/status", {
      method: "GET",
      timeoutMs: CHECK_STATUS_TIMEOUT_MS,
    });
    const job = payload.job;
    if (!job) {
      finishBatchCheck(null);
      return;
    }
    if (job.status === "running") {
      appState.batchCheck.failures = 0;
      appState.batchCheck.jobId = job.id || appState.batchCheck.jobId;
      appState.batchCheck.lastProgress = job.progress;
      setBatchCheckRunningUi();
      scheduleBatchCheckPoll();
      return;
    }
    finishBatchCheck(job, {
      announceResult: appState.batchCheck.announceResult,
    });
  } catch (error) {
    appState.batchCheck.failures += 1;
    renderTaskProgress(
      elements.checkTaskProgress,
      appState.batchCheck.lastProgress,
      {
        state: "running",
        statusText: "检查中",
        detail: "进度读取暂时失败，正在重试；检查任务仍在后台执行。",
      },
    );
    const backoff = Math.min(
      CHECK_STATUS_MAX_BACKOFF_MS,
      CHECK_STATUS_POLL_INTERVAL_MS *
        2 ** Math.min(appState.batchCheck.failures, 3),
    );
    scheduleBatchCheckPoll(backoff);
  } finally {
    appState.batchCheck.polling = false;
  }
}

function watchBatchCheck({ announceResult = false } = {}) {
  appState.batchCheck.failures = 0;
  appState.batchCheck.announceResult = announceResult;
  scheduleBatchCheckPoll(0);
}

elements.checkAll.addEventListener("click", async () => {
  appState.batchCheck.lastProgress = null;
  setBatchCheckRunningUi();
  try {
    const payload = await requestJson("/api/check", {
      method: "POST",
      body: "{}",
      timeoutMs: CHECK_ALL_TIMEOUT_MS,
    });
    appState.batchCheck.jobId = payload.job?.id || "";
    if (payload.job?.progress) {
      appState.batchCheck.lastProgress = payload.job.progress;
      setBatchCheckRunningUi();
    }
    showToast(payload.message);
    watchBatchCheck({ announceResult: true });
  } catch (error) {
    clearBatchCheckPoll();
    setCheckButtonBusy(elements.checkAll, false);
    elements.checkIndicator.hidden = true;
    setPageBusy(false);
    renderTaskProgress(
      elements.checkTaskProgress,
      appState.batchCheck.lastProgress,
      {
        state: "error",
        statusText: "检查失败",
        detail: error.message,
      },
    );
    showToast(error.message, "error");
  }
});

function settingsValidationError(message, field, code = "") {
  const error = new Error(message);
  error.field = field;
  if (code) {
    error.code = code;
  }
  return error;
}

function setSecretInputVisibility(input, isVisible) {
  input.type = isVisible ? "text" : "password";
  const button = elements.settingsForm.querySelector(
    `[data-toggle-secret="${input.id}"]`,
  );
  if (!button) {
    return;
  }
  const label = button.dataset.label || button.getAttribute("aria-label");
  const hiddenLabel = label.replace(/^显示/, "隐藏");
  const visibleLabel = hiddenLabel.replace(/^隐藏/, "显示");
  button.setAttribute("aria-pressed", String(isVisible));
  button.setAttribute("aria-label", isVisible ? hiddenLabel : visibleLabel);
  button.innerHTML = icon(isVisible ? "eye-off" : "eye");
}

function resetSecretInput(input) {
  input.value = "";
  setSecretInputVisibility(input, false);
}

function setAccessCredentialsButtonLabel(label) {
  const labelElement = elements.saveAccessCredentials.querySelector(
    "[data-button-label]",
  );
  if (labelElement) {
    labelElement.textContent = label;
  }
}

function accessHomeTitle(username) {
  const displayName = String(username || "").trim();
  return displayName ? `${displayName}的追更` : "我的追更";
}

function renderAccessIdentity() {
  const access = appState.accessSecurity;
  const username =
    access.configured && access.authenticated
      ? String(access.username || "").trim()
      : "";
  const title = accessHomeTitle(username);
  elements.pageTitle.textContent = title;
  document.title = username ? `${title} · 短剧助手` : "短剧助手";
}

function renderAccessSecurityStatus(status) {
  const configured = Boolean(status?.configured);
  const authenticated = configured
    ? Boolean(status?.authenticated)
    : true;
  appState.accessSecurity = {
    configured,
    authenticated,
    account:
      configured && authenticated ? String(status?.account || "") : "",
    username:
      configured && authenticated ? String(status?.username || "") : "",
    updatedAt:
      configured && authenticated ? status?.updatedAt || null : null,
    loaded: true,
    loading: false,
  };
  renderAccessIdentity();

  elements.accessSecurityStatus.textContent = configured
    ? "已启用"
    : "未启用";
  elements.accessSecurityStatus.classList.toggle(
    "is-enabled",
    configured,
  );
  elements.accessCurrentPasswordField.hidden = !configured;
  elements.accessNewPasswordLabel.textContent = configured
    ? "修改密码（可选）"
    : "设置密码";
  elements.saveAccessCredentials.hidden = false;
  setAccessCredentialsButtonLabel(
    configured ? "保存安全设置" : "启用登录保护",
  );
  elements.logoutAccess.hidden = !configured;
  elements.accessCurrentAccount.dataset.state = configured
    ? "configured"
    : "empty";

  if (configured) {
    const account = appState.accessSecurity.account || "未登录";
    const username = appState.accessSecurity.username || "未登录";
    const loggedIn = appState.accessSecurity.authenticated;
    elements.accessCurrentAccountName.textContent = username;
    elements.accessCurrentAccountMeta.textContent = loggedIn
      ? `登录账号：${account}${
          appState.accessSecurity.updatedAt
            ? ` · 最近修改 ${formatDateTime(
                appState.accessSecurity.updatedAt,
              )}`
            : ""
        }`
      : "当前会话未登录";
    if (loggedIn) {
      elements.accessAccount.value = account;
      elements.accessUsername.value = username;
      elements.accessSecuritySummary.textContent =
        `登录保护已启用。登录账号为“${account}”，首页当前显示为“${username}的追更”。`;
    } else {
      elements.accessSecuritySummary.textContent =
        "登录保护已启用，请重新登录后修改安全设置。";
    }
  } else {
    elements.accessCurrentAccountName.textContent = "尚未设置名称";
    elements.accessCurrentAccountMeta.textContent =
      "启用登录保护后，首页会显示“名称的追更”";
    elements.accessSecuritySummary.textContent =
      "登录保护尚未启用。设置登录账号、名称和密码后，访问短剧助手及接口都需要先登录。";
  }
}

async function loadAccessSecurityStatus({ force = false } = {}) {
  if (
    appState.accessSecurity.loading ||
    (appState.accessSecurity.loaded && !force)
  ) {
    return;
  }

  appState.accessSecurity.loading = true;
  elements.accessSecurityStatus.textContent = "正在读取";
  elements.accessSecurityStatus.classList.remove("is-enabled");
  elements.accessCurrentAccount.dataset.state = "loading";
  elements.accessCurrentAccountName.textContent = "正在读取名称";
  elements.accessCurrentAccountMeta.textContent =
    "正在读取登录保护状态…";
  elements.accessSecuritySummary.textContent = "正在读取登录保护状态…";
  try {
    const status = await requestJson("/api/access/status", {
      timeoutMs: SETTINGS_REQUEST_TIMEOUT_MS,
    });
    renderAccessSecurityStatus(status);
  } catch (error) {
    appState.accessSecurity.loaded = false;
    elements.accessSecurityStatus.textContent = "读取失败";
    elements.accessCurrentAccount.dataset.state = "error";
    elements.accessCurrentAccountName.textContent = "安全信息读取失败";
    elements.accessCurrentAccountMeta.textContent =
      "请稍后重新进入安全设置再试";
    elements.accessSecuritySummary.textContent =
      "暂时无法读取登录保护状态，请重新进入安全设置后再试。";
    setFormFeedback(elements.accessSecurityFeedback, error.message);
  } finally {
    appState.accessSecurity.loading = false;
  }
}

function clearAccessSecurityErrors() {
  for (const input of [
    elements.accessAccount,
    elements.accessUsername,
    elements.accessCurrentPassword,
    elements.accessNewPassword,
    elements.accessConfirmPassword,
  ]) {
    setFieldError(input, false);
  }
}

function focusAccessSecurityField(input) {
  input.focus();
  input.scrollIntoView({
    block: "center",
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}

async function saveAccessCredentials() {
  clearAccessSecurityErrors();
  setFormFeedback(elements.accessSecurityFeedback);

  if (!appState.accessSecurity.loaded) {
    setFormFeedback(
      elements.accessSecurityFeedback,
      "登录保护状态尚未读取完成，请稍后重试。",
    );
    return;
  }

  const configured = appState.accessSecurity.configured;
  const account = elements.accessAccount.value.trim();
  const username = elements.accessUsername.value.trim();
  const currentPassword = elements.accessCurrentPassword.value;
  const newPassword = elements.accessNewPassword.value;
  const confirmPassword = elements.accessConfirmPassword.value;
  const errors = [];

  if (
    account.length < 3 ||
    account.length > 64 ||
    /\s/.test(account)
  ) {
    errors.push([
      elements.accessAccount,
      "登录账号需为 3-64 个字符，且不能包含空格。",
    ]);
  }
  if (
    username.length < 3 ||
    username.length > 64 ||
    /\s/.test(username)
  ) {
    errors.push([
      elements.accessUsername,
      "名称需为 3-64 个字符，且不能包含空格。",
    ]);
  }
  if (configured && !currentPassword) {
    errors.push([
      elements.accessCurrentPassword,
      "请输入当前密码后再保存登录设置。",
    ]);
  }
  if (!configured && !newPassword) {
    errors.push([elements.accessNewPassword, "请设置登录密码。"]);
  } else if (
    newPassword &&
    (newPassword.length < 8 || newPassword.length > 128)
  ) {
    errors.push([
      elements.accessNewPassword,
      "密码需为 8-128 个字符。",
    ]);
  }
  if (confirmPassword !== newPassword && (newPassword || confirmPassword)) {
    errors.push([
      elements.accessConfirmPassword,
      "两次输入的新密码不一致。",
    ]);
  }

  if (errors.length) {
    for (const [input, message] of errors) {
      setFieldError(input, true, message);
    }
    focusAccessSecurityField(errors[0][0]);
    return;
  }

  setButtonBusy(
    elements.saveAccessCredentials,
    true,
    configured ? "保存中…" : "启用中…",
  );
  try {
    const result = await requestJson("/api/access/credentials", {
      method: "PATCH",
      body: JSON.stringify({
        account,
        username,
        currentPassword,
        newPassword,
      }),
      timeoutMs: SETTINGS_REQUEST_TIMEOUT_MS,
    });
    resetSecretInput(elements.accessCurrentPassword);
    resetSecretInput(elements.accessNewPassword);
    resetSecretInput(elements.accessConfirmPassword);
    renderAccessSecurityStatus({
      ...result.credentials,
      authenticated: true,
    });
    const message =
      !configured
        ? "登录保护已启用。"
        : result.accountChanged || result.passwordChanged
          ? "登录账号或密码已更新，旧登录会话已失效。"
          : result.usernameChanged
            ? "名称已更新，登录账号和密码保持不变。"
            : "安全设置已保存。";
    setFormFeedback(
      elements.accessSecurityFeedback,
      message,
      "success",
    );
    showToast(message);
  } catch (error) {
    resetSecretInput(elements.accessCurrentPassword);
    resetSecretInput(elements.accessNewPassword);
    resetSecretInput(elements.accessConfirmPassword);
    const fieldByCode = {
      INVALID_ACCESS_ACCOUNT: elements.accessAccount,
      INVALID_ACCESS_USERNAME: elements.accessUsername,
      INVALID_ACCESS_PASSWORD: elements.accessNewPassword,
      ACCESS_CURRENT_PASSWORD_REQUIRED:
        elements.accessCurrentPassword,
      ACCESS_CURRENT_PASSWORD_INVALID:
        elements.accessCurrentPassword,
    };
    const field = fieldByCode[error.code];
    if (field) {
      setFieldError(field, true, error.message);
      focusAccessSecurityField(field);
    }
    setFormFeedback(elements.accessSecurityFeedback, error.message);
  } finally {
    setButtonBusy(elements.saveAccessCredentials, false);
    setAccessCredentialsButtonLabel(
      appState.accessSecurity.configured
        ? "保存安全设置"
        : "启用登录保护",
    );
  }
}

function renderSystemSettingsInfo(info) {
  const version = String(info?.version || "").trim();
  const installedVersion = String(info?.installedVersion || "").trim();
  const restartRequired = Boolean(info?.restartRequired);
  const repositoryUrl = safeHttpsUrl(info?.repositoryUrl);
  const releasesUrl = safeHttpsUrl(info?.releasesUrl);
  appState.systemSettings.info = {
    ...(appState.systemSettings.info || {}),
    ...info,
  };
  elements.systemVersion.textContent = version ? `v${version}` : "版本未知";
  elements.systemVersion.classList.toggle("is-pending", restartRequired);
  elements.systemVersion.title = restartRequired
    ? `已安装 v${installedVersion || version}，重启后生效`
    : "";
  elements.systemVersionDetail.textContent = version || "—";
  elements.systemInstalledRow.hidden = !restartRequired;
  elements.systemInstalledVersion.textContent =
    restartRequired && installedVersion ? installedVersion : "—";
  if (repositoryUrl) {
    elements.systemRepositoryLink.href = repositoryUrl;
  }
  if (releasesUrl) {
    elements.systemReleasesLink.href = releasesUrl;
  }
}

async function loadSystemSettings({ force = false } = {}) {
  if (
    appState.systemSettings.loading ||
    (appState.systemSettings.loaded && !force)
  ) {
    return;
  }

  appState.systemSettings.loading = true;
  elements.systemVersion.textContent = "正在读取";
  elements.systemUpdateStatus.textContent = "正在读取版本信息…";
  elements.systemUpdateStatus.classList.remove("is-error");
  elements.systemUpdateLink.hidden = true;
  try {
    const info = await requestJson("/api/system/update", {
      timeoutMs: SETTINGS_REQUEST_TIMEOUT_MS,
    });
    renderSystemSettingsInfo(info);
    appState.systemSettings.loaded = true;
    elements.systemUpdateStatus.classList.toggle(
      "is-pending",
      Boolean(info.restartRequired),
    );
    elements.systemUpdateStatus.textContent = info.restartRequired
      ? `本地已安装 v${info.installedVersion}，重启短剧助手后生效。`
      : "尚未检查更新。";
  } catch (error) {
    elements.systemVersion.textContent = "读取失败";
    elements.systemUpdateStatus.textContent = error.message;
    elements.systemUpdateStatus.classList.add("is-error");
  } finally {
    appState.systemSettings.loading = false;
  }
}

async function checkSystemUpdate() {
  setButtonBusy(elements.checkSystemUpdate, true, "检查中…");
  elements.systemUpdateStatus.textContent = "正在连接 GitHub 检查更新…";
  elements.systemUpdateStatus.classList.remove("is-error");
  elements.systemUpdateLink.hidden = true;
  elements.systemUpdateLink.removeAttribute("href");
  try {
    const result = await requestJson("/api/system/update", {
      method: "POST",
      body: "{}",
      timeoutMs: 20_000,
    });
    renderSystemSettingsInfo({
      ...(appState.systemSettings.info || {}),
      version: result.currentVersion,
      installedVersion: result.installedVersion,
      restartRequired: result.restartRequired,
    });
    appState.systemSettings.loaded = true;
    elements.systemUpdateStatus.classList.toggle(
      "is-pending",
      Boolean(result.restartRequired),
    );
    elements.systemUpdateStatus.textContent = result.message;
    if (result.available) {
      const releaseUrl = safeHttpsUrl(result.releaseUrl);
      if (releaseUrl) {
        elements.systemUpdateLink.href = releaseUrl;
        elements.systemUpdateLink.querySelector("span").textContent =
          `查看 v${result.latestVersion}`;
        elements.systemUpdateLink.hidden = false;
      }
    }
  } catch (error) {
    elements.systemUpdateStatus.textContent = error.message;
    elements.systemUpdateStatus.classList.add("is-error");
  } finally {
    setButtonBusy(elements.checkSystemUpdate, false);
  }
}

function discoveryReminderDurationMinutes() {
  const value = Number(elements.discoveryReminderDuration.value);
  const multiplier =
    discoveryReminderUnitMinutes[elements.discoveryReminderUnit.value];
  if (
    !Number.isFinite(value) ||
    !Number.isFinite(multiplier) ||
    value < 0
  ) {
    return Number.NaN;
  }
  return value * multiplier;
}

function syncDiscoveryReminderFields() {
  const unit = elements.discoveryReminderUnit.value;
  const multiplier =
    discoveryReminderUnitMinutes[unit] ||
    discoveryReminderUnitMinutes.minutes;
  elements.discoveryReminderDuration.max = String(
    43_200 / multiplier,
  );
  elements.discoveryReminderUnit.dataset.minutesPerUnit = String(
    multiplier,
  );

  const duration = Number(elements.discoveryReminderDuration.value);
  const enabled = Number.isFinite(duration) && duration > 0;
  elements.discoveryReminderCron.disabled = !enabled;

  const pendingCount = Number(
    appState.dashboard?.settings?.pendingDiscoveryReminderCount || 0,
  );
  const status = elements.discoveryReminderStatus;
  status.classList.toggle("is-active", enabled);
  status.textContent = !enabled
    ? "未启用"
    : pendingCount > 0
      ? `持续提醒 ${pendingCount} 条`
      : "已启用";
}

function setDiscoveryReminderDuration(totalMinutes) {
  const minutes =
    Number.isFinite(Number(totalMinutes)) && Number(totalMinutes) >= 0
      ? Number(totalMinutes)
      : 0;
  let unit = "minutes";
  if (minutes > 0 && minutes % 1440 === 0) {
    unit = "days";
  } else if (minutes > 0 && minutes % 60 === 0) {
    unit = "hours";
  }
  elements.discoveryReminderUnit.value = unit;
  elements.discoveryReminderDuration.value = String(
    minutes / discoveryReminderUnitMinutes[unit],
  );
  syncDiscoveryReminderFields();
}

function syncProxySettings() {
  const proxy = elements.proxySettings;
  proxy.config.hidden = !proxy.enabled.checked;
  proxy.root.classList.toggle("is-enabled", proxy.enabled.checked);
  if (proxy.clear.checked) {
    proxy.status.textContent = "保存后清除";
  } else if (proxy.configured) {
    proxy.status.textContent = "已配置";
  } else if (proxy.enabled.checked) {
    proxy.status.textContent = "待填写";
  } else {
    proxy.status.textContent = "未配置";
  }
}

function setProxySettingsMetadata(proxy, { resetValues = false } = {}) {
  const settings = elements.proxySettings;
  settings.configured = Boolean(proxy?.configured);
  settings.enabled.checked = Boolean(proxy?.enabled);
  settings.clear.hidden = !settings.configured;
  settings.url.placeholder = proxy?.urlHint
    ? `已保存 ${proxy.urlHint}，留空保持不变`
    : "例如 http://127.0.0.1:7890";

  const channels = proxy?.channels || {};
  for (const input of elements.proxyChannelInputs) {
    input.checked = channels[input.dataset.proxyChannel] === true;
  }

  if (resetValues) {
    settings.clear.checked = false;
    resetSecretInput(settings.url);
  }
  syncProxySettings();
}

function nextNotificationItemId(type) {
  let id;
  do {
    appState.notificationItemSequence += 1;
    id = `notification-${type}-${Date.now()}-${appState.notificationItemSequence}`;
  } while (
    appState.notificationItems.some((item) => item.id === id)
  );
  return id;
}

function normalizeNotificationItems(items) {
  const usedIds = new Set();
  return (Array.isArray(items) ? items : [])
    .map((source, index) => {
      if (
        !source ||
        !notificationChannelOrder.includes(source.type)
      ) {
        return null;
      }
      let id =
        typeof source.id === "string" ? source.id.trim() : "";
      if (!/^[A-Za-z0-9_-]{1,80}$/.test(id) || usedIds.has(id)) {
        id = `notification-${source.type}-${Date.now()}-${index + 1}`;
        let suffix = 2;
        while (usedIds.has(id)) {
          id = `notification-${source.type}-${Date.now()}-${suffix}`;
          suffix += 1;
        }
      }
      usedIds.add(id);
      const values =
        source.values &&
        typeof source.values === "object" &&
        !Array.isArray(source.values)
          ? { ...source.values }
          : {};
      const meta =
        source.meta &&
        typeof source.meta === "object" &&
        !Array.isArray(source.meta)
          ? { ...source, ...source.meta }
          : { ...source };
      const name =
        typeof source.name === "string"
          ? [...source.name.trim()].slice(0, 64).join("")
          : "";
      return {
        id,
        type: source.type,
        ...(name ? { name } : {}),
        enabled: source.enabled === true,
        values,
        meta,
      };
    })
    .filter(Boolean);
}

function notificationItemDisplayLabel(item) {
  if (item.name) {
    return item.name;
  }
  const sameTypeItems = appState.notificationItems.filter(
    (entry) => entry.type === item.type,
  );
  const baseLabel = notificationChannelLabels[item.type];
  if (sameTypeItems.length <= 1) {
    return baseLabel;
  }
  const index = sameTypeItems.findIndex((entry) => entry.id === item.id);
  return `${baseLabel} ${index + 1}`;
}

function normalizeNotificationNameInput(input) {
  const name = [...String(input.value || "")].slice(0, 64).join("");
  if (input.value !== name) {
    input.value = name;
  }
  return name.trim();
}

function notificationItemField(item, fieldKey) {
  return notificationTypeDefinitions[item.type]?.fields.find(
    (field) => field.key === fieldKey,
  );
}

function notificationItemFieldInput(itemId, fieldKey) {
  return (
    elements.notificationEditor.querySelector(
      `[data-notification-id="${itemId}"] [data-notification-field="${fieldKey}"]`,
    ) ||
    elements.notificationItems.querySelector(
      `[data-notification-id="${itemId}"] [data-notification-field="${fieldKey}"]`,
    )
  );
}

function notificationFieldConfigured(item, field) {
  return Boolean(field.configured?.(item));
}

function notificationFieldValue(item, field) {
  return String(item.values?.[field.key] ?? "");
}

function notificationItemConfigured(item) {
  const fields = notificationTypeDefinitions[item.type]?.fields || [];
  return fields
    .filter((field) => field.required)
    .every(
      (field) =>
        Boolean(notificationFieldValue(item, field).trim()) ||
        notificationFieldConfigured(item, field),
    );
}

function notificationItemHasStoredConfiguration(item) {
  const fields = notificationTypeDefinitions[item.type]?.fields || [];
  return fields.some((field) => notificationFieldConfigured(item, field));
}

function notificationItemStatus(item) {
  const configured = notificationItemConfigured(item);
  if (item.enabled && configured) {
    return { label: "已启用", className: "is-enabled" };
  }
  if (item.enabled) {
    return { label: "待填写", className: "is-incomplete" };
  }
  if (configured) {
    return { label: "已配置", className: "is-configured" };
  }
  if (notificationItemHasStoredConfiguration(item)) {
    return { label: "待补充", className: "is-incomplete" };
  }
  return { label: "未配置", className: "is-empty" };
}

function syncNotificationItemStatus(itemId) {
  const item = appState.notificationItems.find(
    (entry) => entry.id === itemId,
  );
  if (!item) {
    return;
  }
  const status = notificationItemStatus(item);
  const cards = [
    ...elements.notificationItems.querySelectorAll(
      `[data-notification-id="${itemId}"]`,
    ),
    ...elements.notificationEditor.querySelectorAll(
      `[data-notification-id="${itemId}"]`,
    ),
  ];
  for (const card of cards) {
    const statusElements = card.querySelectorAll(
      "[data-notification-status]",
    );
    for (const statusElement of statusElements) {
      statusElement.textContent = status.label;
      statusElement.classList.remove(
        "is-enabled",
        "is-configured",
        "is-incomplete",
        "is-empty",
      );
      statusElement.classList.add(status.className);
    }
    card.classList.toggle("is-enabled", item.enabled);
  }
}

function notificationFieldHint(item, field) {
  const hintKeys = {
    key: ["keyHint"],
    topic: ["topicHint"],
    token: ["tokenHint"],
    botToken: ["tokenHint"],
    chatId: ["chatIdHint"],
    secret: ["secretHint"],
    accessToken: ["accessTokenHint"],
  };
  const hint = (hintKeys[field.key] || [])
    .map((key) => String(item.meta?.[key] || "").trim())
    .find(Boolean);
  return hint
    ? `已保存 ${hint}，留空保持不变`
    : "已保存，留空保持不变";
}

function notificationItemFieldMarkup(item, field, inputId, helpId, errorId) {
  const configured = notificationFieldConfigured(item, field);
  const value = notificationFieldValue(item, field);
  const placeholder = configured
    ? notificationFieldHint(item, field)
    : field.placeholder;
  const optionalLabel = field.optional ? "（可选）" : "";
  const requiredMark = field.required
    ? ' <span aria-hidden="true">*</span>'
    : "";
  const autocapitalize = field.autocapitalize
    ? ` autocapitalize="${escapeHtml(field.autocapitalize)}"`
    : "";
  const autocorrect =
    field.autocapitalize === "off" ? ' autocorrect="off"' : "";
  const spellcheck =
    field.spellcheck === false ? ' spellcheck="false"' : "";
  const inputmode = field.inputmode
    ? ` inputmode="${escapeHtml(field.inputmode)}"`
    : "";
  const required =
    field.required && !configured ? " required" : "";
  const input = `
    <input
      id="${inputId}"
      name="${escapeHtml(inputId)}"
      type="${escapeHtml(field.type)}"
      value="${escapeHtml(value)}"
      autocomplete="${escapeHtml(field.autocomplete || "off")}"${autocapitalize}${autocorrect}${spellcheck}${inputmode}${required}
      placeholder="${escapeHtml(placeholder)}"
      data-notification-field="${escapeHtml(field.key)}"
      aria-describedby="${helpId} ${errorId}"
    >
  `;
  return `
    <div class="field notification-item__field">
      <label for="${inputId}">
        ${escapeHtml(field.label)}${optionalLabel}${requiredMark}
      </label>
      <p class="field__help" id="${helpId}">${escapeHtml(field.help)}</p>
      ${
        field.type === "password"
          ? `
            <div class="input-with-action">
              ${input}
              <button
                class="input-action"
                type="button"
                data-toggle-secret="${inputId}"
                data-label="显示 ${escapeHtml(field.label)}"
                aria-label="显示 ${escapeHtml(field.label)}"
                aria-controls="${inputId}"
                aria-pressed="false"
              >
                ${icon("eye")}
              </button>
            </div>
          `
          : input
      }
      <p
        class="field__feedback"
        id="${errorId}"
        data-notification-field-error
        aria-live="polite"
      ></p>
    </div>
  `;
}

function notificationItemMarkup(item, displayLabel) {
  const definition = notificationTypeDefinitions[item.type];
  const titleId = `notification-title-${item.id}`;
  const toggleId = `notification-enabled-${item.id}`;
  const index = appState.notificationItems.findIndex(
    (entry) => entry.id === item.id,
  );
  const canMoveUp = index > 0;
  const canMoveDown =
    index >= 0 && index < appState.notificationItems.length - 1;
  return `
    <article
      class="notification-summary-card${item.enabled ? " is-enabled" : ""}"
      data-notification-id="${item.id}"
      data-notification-type="${item.type}"
      aria-labelledby="${titleId}"
    >
      <div class="notification-summary-card__top">
        <button
          class="notification-summary-card__open"
          type="button"
          data-edit-notification
          aria-label="编辑 ${escapeHtml(displayLabel)}"
        >
          <span class="notification-summary-card__icon" aria-hidden="true">
            ${icon(notificationChannelIconNames[item.type] || "bell")}
          </span>
          <span class="notification-summary-card__copy">
            <span class="notification-summary-card__type">
              ${escapeHtml(notificationChannelLabels[item.type])}
            </span>
            <strong id="${titleId}">${escapeHtml(displayLabel)}</strong>
            <span class="notification-summary-card__description">
              ${escapeHtml(definition.description)}
            </span>
          </span>
        </button>
        <div class="notification-summary-card__quick-actions">
          <button
            class="notification-summary-card__order"
            type="button"
            data-move-notification="up"
            aria-label="上移 ${escapeHtml(displayLabel)}"
            title="上移"
            ${canMoveUp ? "" : "disabled"}
          >
            ${icon(
              "arrow-right",
              "icon notification-summary-card__order-icon is-up",
            )}
          </button>
          <button
            class="notification-summary-card__order"
            type="button"
            data-move-notification="down"
            aria-label="下移 ${escapeHtml(displayLabel)}"
            title="下移"
            ${canMoveDown ? "" : "disabled"}
          >
            ${icon(
              "arrow-right",
              "icon notification-summary-card__order-icon is-down",
            )}
          </button>
          <button
            class="notification-drag-handle"
            type="button"
            data-notification-drag-handle
            aria-label="拖动调整 ${escapeHtml(displayLabel)} 的顺序"
            title="拖动调整顺序"
            draggable="false"
          >
            ${icon("grip-vertical")}
          </button>
          <button
            class="icon-button notification-summary-card__delete"
            type="button"
            data-delete-notification
            aria-label="删除 ${escapeHtml(displayLabel)}"
            title="删除 ${escapeHtml(displayLabel)}"
          >
            ${icon("trash")}
          </button>
        </div>
      </div>
      <div class="notification-summary-card__footer">
        <label class="channel-toggle notification-summary-card__toggle" for="${toggleId}">
          <input
            id="${toggleId}"
            type="checkbox"
            data-notification-enabled
            ${item.enabled ? "checked" : ""}
          >
          <span class="channel-toggle__track" aria-hidden="true"></span>
          <span>启用</span>
        </label>
        <button
          class="notification-summary-card__edit"
          type="button"
          data-edit-notification
          aria-label="打开 ${escapeHtml(displayLabel)} 的配置"
        >
          <span>查看配置</span>
          ${icon("arrow-right")}
        </button>
      </div>
    </article>
  `;
}

function renderNotificationItems(items) {
  appState.notificationItems = normalizeNotificationItems(items);
  const markup = appState.notificationItems
    .map((item) => {
      const displayLabel = notificationItemDisplayLabel(item);
      return { item, displayLabel };
    })
    .map(({ item, displayLabel }) =>
      notificationItemMarkup(item, displayLabel),
    )
    .join("");
  if (markup !== appState.notificationItemsMarkup) {
    elements.notificationItems.innerHTML = markup;
    appState.notificationItemsMarkup = markup;
  }
  elements.notificationEmpty.hidden =
    appState.notificationItems.length > 0;
  if (appState.activeNotificationId) {
    const activeItem = appState.notificationItems.find(
      (item) => item.id === appState.activeNotificationId,
    );
    if (activeItem) {
      renderNotificationEditor(activeItem);
    } else {
      appState.activeNotificationId = null;
      elements.notificationEditor.hidden = true;
    }
  }
}

function clearNotificationDragState() {
  const drag = appState.notificationDrag;
  if (!drag) {
    return;
  }
  drag.card?.style.removeProperty("transform");
  elements.notificationItems
    .querySelectorAll(
      ".is-dragging, .is-drop-before, .is-drop-after",
    )
    .forEach((card) => {
      card.classList.remove(
        "is-dragging",
        "is-drop-before",
        "is-drop-after",
      );
    });
  document.body.classList.remove("is-notification-dragging");
  appState.notificationDrag = null;
}

function notificationDropIndex(drag, pointerY) {
  let index = 0;
  for (const rect of drag.siblingRects) {
    if (pointerY > rect.top + rect.height / 2) {
      index += 1;
    }
  }
  return index;
}

function setNotificationDropMarker(drag, dropIndex) {
  for (const card of elements.notificationItems.querySelectorAll(
    ".is-drop-before, .is-drop-after",
  )) {
    card.classList.remove("is-drop-before", "is-drop-after");
  }
  if (dropIndex < drag.siblingRects.length) {
    elements.notificationItems
      .querySelector(
        `[data-notification-id="${drag.siblingRects[dropIndex].id}"]`,
      )
      ?.classList.add("is-drop-before");
  } else if (drag.siblingRects.length > 0) {
    elements.notificationItems
      .querySelector(
        `[data-notification-id="${
          drag.siblingRects[drag.siblingRects.length - 1].id
        }"]`,
      )
      ?.classList.add("is-drop-after");
  }
}

function focusNotificationDragHandle(itemId) {
  requestAnimationFrame(() => {
    elements.notificationItems
      .querySelector(
        `[data-notification-id="${itemId}"] [data-notification-drag-handle]`,
      )
      ?.focus({ preventScroll: true });
  });
}

function reorderNotificationItem(itemId, dropIndex, { focus = true } = {}) {
  const fromIndex = appState.notificationItems.findIndex(
    (item) => item.id === itemId,
  );
  if (fromIndex < 0) {
    return false;
  }
  const nextIndex = Math.max(
    0,
    Math.min(dropIndex, appState.notificationItems.length - 1),
  );
  if (fromIndex === nextIndex) {
    return false;
  }
  const [item] = appState.notificationItems.splice(fromIndex, 1);
  appState.notificationItems.splice(nextIndex, 0, item);
  renderNotificationItems(appState.notificationItems);
  setFormFeedback(
    elements.settingsFeedback,
    "已调整通知渠道顺序。",
    "success",
  );
  if (focus) {
    focusNotificationDragHandle(itemId);
  }
  return true;
}

function startNotificationDrag(event, handle) {
  if (event.button !== 0 || appState.activeNotificationId) {
    return;
  }
  const card = handle.closest("[data-notification-id]");
  const itemId = card?.dataset.notificationId;
  if (!card || !itemId) {
    return;
  }
  const rect = card.getBoundingClientRect();
  const siblingRects = [...elements.notificationItems.children]
    .filter((entry) => entry !== card)
    .map((entry) => {
      const siblingRect = entry.getBoundingClientRect();
      return {
        id: entry.dataset.notificationId,
        top: siblingRect.top,
        height: siblingRect.height,
      };
    });
  appState.notificationDrag = {
    card,
    handle,
    itemId,
    pointerId: event.pointerId,
    startY: event.clientY,
    pointerY: event.clientY,
    top: rect.top,
    left: rect.left,
    width: rect.width,
    siblingRects,
    dropIndex: appState.notificationItems.findIndex(
      (item) => item.id === itemId,
    ),
    started: false,
  };
  handle.setPointerCapture?.(event.pointerId);
  handle.focus({ preventScroll: true });
}

function moveNotificationDrag(event) {
  const drag = appState.notificationDrag;
  if (!drag || drag.pointerId !== event.pointerId) {
    return;
  }
  event.preventDefault();
  drag.pointerY = event.clientY;
  const deltaY = event.clientY - drag.startY;
  if (!drag.started && Math.abs(deltaY) < 3) {
    return;
  }
  if (!drag.started) {
    drag.started = true;
    drag.card.classList.add("is-dragging");
    document.body.classList.add("is-notification-dragging");
  }
  drag.card.style.transform = `translate3d(0, ${deltaY}px, 0)`;
  drag.dropIndex = notificationDropIndex(drag, event.clientY);
  setNotificationDropMarker(drag, drag.dropIndex);
}

function finishNotificationDrag(event, { cancelled = false } = {}) {
  const drag = appState.notificationDrag;
  if (
    !drag ||
    (event.pointerId !== undefined && drag.pointerId !== event.pointerId)
  ) {
    return;
  }
  const { itemId, dropIndex, started } = drag;
  drag.handle.releasePointerCapture?.(drag.pointerId);
  clearNotificationDragState();
  if (!cancelled && started) {
    reorderNotificationItem(itemId, dropIndex);
  } else {
    focusNotificationDragHandle(itemId);
  }
}

function createNotificationItem(type) {
  if (!notificationTypeDefinitions[type]) {
    return null;
  }
  const item = {
    id: nextNotificationItemId(type),
    type,
    enabled: false,
    values: {},
    meta: {},
  };
  appState.notificationItems.push(item);
  renderNotificationItems(appState.notificationItems);
  return item;
}

function notificationEditorMarkup(item, displayLabel) {
  const definition = notificationTypeDefinitions[item.type];
  const status = notificationItemStatus(item);
  const toggleId = `notification-editor-enabled-${item.id}`;
  const nameId = `notification-editor-name-${item.id}`;
  const fields = definition.fields
    .map((field) => {
      const inputId = `notification-field-${item.id}-${field.key}`;
      const helpId = `${inputId}-help`;
      return notificationItemFieldMarkup(
        item,
        field,
        inputId,
        helpId,
        `${inputId}-error`,
      );
    })
    .join("");
  return `
    <div class="notification-subview-bar">
      <button
        class="notification-subview-back"
        type="button"
        data-notification-back
      >
        ${icon("arrow-left")}
        <span>返回通知设置</span>
      </button>
      <p>编辑通知渠道</p>
    </div>
    <section
      class="notification-channel-editor__panel${item.enabled ? " is-enabled" : ""}"
      data-notification-id="${item.id}"
      data-notification-type="${item.type}"
      aria-label="${escapeHtml(displayLabel)} 配置"
    >
      <header class="notification-channel-editor__header">
        <div class="notification-channel-editor__identity">
          <span>${escapeHtml(notificationChannelLabels[item.type])}</span>
          <h3>${escapeHtml(displayLabel)}</h3>
          <p>${escapeHtml(definition.description)}</p>
        </div>
        <div class="notification-channel-editor__state">
          <span
            class="notification-item__status ${status.className}"
            data-notification-status
          >${status.label}</span>
          <label class="channel-toggle" for="${toggleId}">
            <input
              id="${toggleId}"
              type="checkbox"
              data-notification-enabled
              ${item.enabled ? "checked" : ""}
            >
            <span class="channel-toggle__track" aria-hidden="true"></span>
            <span>启用</span>
          </label>
        </div>
      </header>
      <div class="notification-channel-editor__body">
        <div class="field notification-item__field">
          <label for="${nameId}">名称</label>
          <p class="field__help" id="${nameId}-help">
            用于区分多个通知渠道，留空时显示渠道类型。
          </p>
          <input
            id="${nameId}"
            name="${nameId}"
            type="text"
            maxlength="64"
            autocomplete="off"
            placeholder="${escapeHtml(notificationChannelLabels[item.type])}"
            value="${escapeHtml(item.name || "")}"
            data-notification-name
            aria-describedby="${nameId}-help"
          >
        </div>
        ${fields}
      </div>
    </section>
  `;
}

function renderNotificationEditor(item) {
  const label = notificationItemDisplayLabel(item);
  elements.notificationEditor.innerHTML = notificationEditorMarkup(
    item,
    label,
  );
}

function showNotificationOverview({
  focusId = "",
  focusTemplateType = "",
  renderItems = true,
} = {}) {
  clearNotificationDragState();
  appState.activeNotificationId = null;
  appState.activeNotificationTemplate = null;
  elements.notificationOverview.hidden = false;
  elements.notificationEditor.hidden = true;
  elements.notificationEditor.innerHTML = "";
  closeNotificationTemplateEditors();
  elements.notificationTemplateEditors.hidden = true;
  if (renderItems) {
    renderNotificationItems(appState.notificationItems);
  }
  if (focusId) {
    elements.notificationItems
      .querySelector(
        `[data-notification-id="${focusId}"] [data-edit-notification]`,
      )
      ?.focus({ preventScroll: true });
  } else if (focusTemplateType) {
    elements.notificationTemplateCards
      .querySelector(
        `[data-edit-notification-template="${focusTemplateType}"]`,
      )
      ?.focus({ preventScroll: true });
  }
}

function openNotificationEditor(id, { focus = true } = {}) {
  const item = appState.notificationItems.find((entry) => entry.id === id);
  if (!item) {
    return;
  }
  appState.activeNotificationId = item.id;
  appState.activeNotificationTemplate = null;
  elements.notificationOverview.hidden = true;
  closeNotificationTemplateEditors();
  elements.notificationTemplateEditors.hidden = true;
  elements.notificationEditor.hidden = false;
  renderNotificationEditor(item);
  if (focus) {
    elements.notificationEditor
      .querySelector("[data-notification-name]")
      ?.focus();
  }
}

function setSettingsTab(
  tab,
  { focusTab = false, focusFirstField = false } = {},
) {
  const nextTab = SETTINGS_TABS.includes(tab) ? tab : "general";
  const previousTab = appState.settingsTab;
  if (nextTab === "notification" && previousTab !== "notification") {
    showNotificationOverview();
  }
  appState.settingsTab = nextTab;

  let selectedButton = null;
  for (const button of elements.settingsTabs) {
    const selected = button.dataset.settingsTab === nextTab;
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
    if (selected) {
      selectedButton = button;
      if (focusTab) {
        button.focus();
      }
    }
  }
  for (const panel of elements.settingsPanels) {
    panel.hidden = panel.dataset.settingsPanel !== nextTab;
  }

  const saveLabels = {
    general: "保存常规设置",
    notification: "保存通知设置",
    account: "保存账号同步",
  };
  if (saveLabels[nextTab]) {
    elements.saveSettingsLabel.textContent = saveLabels[nextTab];
  }
  elements.saveSettings.hidden =
    nextTab === "security" || nextTab === "system";
  elements.testNotifications.hidden = nextTab !== "notification";

  if (nextTab === "security") {
    void loadAccessSecurityStatus();
  } else if (nextTab === "system") {
    void loadSystemSettings({ force: true });
  }

  if (focusFirstField) {
    const firstFields = {
      general: elements.checkCron,
      notification:
        elements.notificationOverview.hidden
          ? elements.notificationEditor.querySelector(
              "[data-notification-name], [data-notification-field]",
            )
          : elements.addNotification,
      account: elements.settingsAccountLogin.hidden
        ? elements.accountSyncCron
        : elements.settingsAccountLogin,
      security: elements.accessUsername,
      system: elements.checkSystemUpdate,
    };
    const firstField = firstFields[nextTab];
    firstField?.focus();
  }
}

function notificationTemplateField(type, field) {
  return elements.settingsForm.querySelector(
    `[data-notification-template="${type}"] [data-template-field="${field}"]`,
  );
}

function notificationTemplateFieldElements(type) {
  return notificationTemplateFieldOrder
    .map((field) => notificationTemplateField(type, field))
    .filter(Boolean);
}

function notificationTemplateIsCustomized(type) {
  return notificationTemplateFieldElements(type).some((field) => {
    const fieldName = field.dataset.templateField;
    return (
      String(field.value || "") !==
      notificationTemplateDefaults[type]?.[fieldName]
    );
  });
}

function notificationTemplateCardMarkup(type) {
  const customized = notificationTemplateIsCustomized(type);
  return `
    <article
      class="notification-template-card"
      data-notification-template-card="${type}"
    >
      <button
        class="notification-template-card__open"
        type="button"
        data-edit-notification-template="${type}"
        aria-label="编辑${escapeHtml(notificationTemplateLabels[type])}模板"
      >
        <span class="notification-template-card__copy">
          <strong>${escapeHtml(notificationTemplateLabels[type])}</strong>
          <span>${escapeHtml(notificationTemplateDescriptions[type])}</span>
        </span>
        <span
          class="template-editor__state${customized ? " is-customized" : ""}"
          data-template-card-state
        >${customized ? "已自定义" : "默认模板"}</span>
        ${icon("chevron-right", "icon notification-template-card__chevron")}
      </button>
    </article>
  `;
}

function renderNotificationTemplateCards() {
  elements.notificationTemplateCards.innerHTML = Object.keys(
    notificationTemplateLabels,
  )
    .map(notificationTemplateCardMarkup)
    .join("");
}

function initializeNotificationTemplateEditors() {
  for (const editor of elements.notificationTemplates) {
    if (editor.parentElement !== elements.notificationTemplateForms) {
      elements.notificationTemplateForms.append(editor);
    }
    editor.hidden = true;
    editor.open = false;
    const summary = editor.querySelector("summary");
    if (summary) {
      summary.hidden = true;
    }
  }
  elements.notificationTemplateSource.hidden = true;
  renderNotificationTemplateCards();
}

function closeNotificationTemplateEditors() {
  for (const editor of elements.notificationTemplates) {
    editor.hidden = true;
    editor.open = false;
    const summary = editor.querySelector("summary");
    if (summary) {
      summary.hidden = true;
    }
  }
}

function openNotificationTemplateEditor(type, { focus = true } = {}) {
  const editor = elements.notificationTemplates.find(
    (entry) => entry.dataset.notificationTemplate === type,
  );
  if (!editor) {
    return;
  }
  appState.activeNotificationId = null;
  appState.activeNotificationTemplate = type;
  elements.notificationOverview.hidden = true;
  elements.notificationEditor.hidden = true;
  elements.notificationEditor.innerHTML = "";
  elements.notificationTemplateEditors.hidden = false;
  elements.notificationTemplateEditorTitle.textContent =
    `编辑通知模板 · ${notificationTemplateLabels[type]}`;
  for (const entry of elements.notificationTemplates) {
    const selected = entry === editor;
    entry.hidden = !selected;
    entry.open = selected;
    const summary = entry.querySelector("summary");
    if (summary) {
      summary.hidden = true;
    }
  }
  refreshNotificationTemplateEditor(editor);
  if (focus) {
    notificationTemplateField(type, "title")?.focus();
  }
}

function renderNotificationTemplateText(template, variables) {
  return String(template ?? "").replace(
    notificationTemplateVariablePattern,
    (match, name) =>
      Object.prototype.hasOwnProperty.call(variables, name)
        ? String(variables[name] ?? "")
        : match,
  );
}

function notificationTemplatePreviewLine(value, variables) {
  return renderNotificationTemplateText(value, variables)
    .replace(/\s+/gu, " ")
    .trim()
    .replace(/^(?:[•·]\s*)+/u, "")
    .trim();
}

function refreshNotificationTemplateEditor(editor) {
  const type = editor?.dataset.notificationTemplate;
  const example = notificationTemplateExamples[type];
  if (!editor || !example) {
    return;
  }
  const fields = notificationTemplateFieldElements(type);
  const titleField = notificationTemplateField(type, "title");
  const bodyField = notificationTemplateField(type, "body");
  const previewTitle = editor.querySelector(
    "[data-template-preview-title]",
  );
  const previewBody = editor.querySelector(
    "[data-template-preview-body]",
  );
  const stateLabel = editor.querySelector("[data-template-state]");
  const title = titleField?.value || "";
  const body = bodyField?.value || "";
  const customized = notificationTemplateIsCustomized(type);
  const updates = [
    ["seasonLine", "season"],
    ["episodeLine", "episode"],
    ["completedLine", "completed"],
  ]
    .map(([fieldName, eventName]) => {
      const field = notificationTemplateField(type, fieldName);
      const eventExample = notificationTemplateExampleEvents[eventName];
      const value = String(field?.value || "").trim();
      const content =
        (value
          ? notificationTemplatePreviewLine(value, eventExample.variables)
          : "") || eventExample.defaultLine;
      const sample = editor.querySelector(
        `[data-template-field-preview="${fieldName}"]`,
      );
      if (sample) {
        sample.textContent = `• ${content}`;
      }
      return `• ${content}`;
    })
    .join("\n");
  const variables = {
    ...example.shellVariables,
    updates,
  };

  if (stateLabel) {
    stateLabel.textContent = customized ? "已自定义" : "默认模板";
    stateLabel.classList.toggle("is-customized", customized);
  }
  const templateCard = elements.notificationTemplateCards.querySelector(
    `[data-notification-template-card="${type}"]`,
  );
  const templateCardState = templateCard?.querySelector(
    "[data-template-card-state]",
  );
  if (templateCardState) {
    templateCardState.textContent = customized
      ? "已自定义"
      : "默认模板";
    templateCardState.classList.toggle("is-customized", customized);
  }
  for (const field of fields) {
    const fieldName = field.dataset.templateField;
    const restoreButton = field
      .closest(".template-field")
      ?.querySelector("[data-restore-template-field]");
    if (restoreButton) {
      restoreButton.disabled =
        String(field.value || "") ===
        notificationTemplateDefaults[type]?.[fieldName];
    }
    const counter = field
      .closest(".template-field")
      ?.querySelector("[data-template-counter]");
    if (counter) {
      const length = [...String(field.value || "")].length;
      const maxLength =
        notificationTemplateFieldMaxLengths[field.dataset.templateField];
      const showCounter = length >= Math.ceil(maxLength * 0.75);
      counter.textContent = showCounter ? `${length} / ${maxLength}` : "";
      counter.classList.toggle("is-over-limit", length > maxLength);
    }
  }
  previewTitle.textContent = title.trim()
    ? renderNotificationTemplateText(title, variables)
    : example.defaultTitle;
  previewBody.textContent = body.trim()
    ? renderNotificationTemplateText(body, variables)
    : renderNotificationTemplateText(
        example.defaultBodyTemplate,
        variables,
      );
}

function refreshAllNotificationTemplateEditors() {
  for (const editor of elements.notificationTemplates) {
    refreshNotificationTemplateEditor(editor);
  }
}

function setNotificationTemplateValues(templates) {
  for (const editor of elements.notificationTemplates) {
    const type = editor.dataset.notificationTemplate;
    const template = templates?.[type] || {};
    for (const field of notificationTemplateFieldElements(type)) {
      const fieldName = field.dataset.templateField;
      const value = String(template[fieldName] ?? "");
      field.value = value.trim()
        ? value
        : notificationTemplateDefaults[type]?.[fieldName] || "";
      setFieldError(field, false);
    }
    refreshNotificationTemplateEditor(editor);
  }
  renderNotificationTemplateCards();
}

function validateNotificationTemplateField(type, field, input) {
  const value = String(input.value ?? "").replace(/\r\n?/g, "\n");
  const maxLength = notificationTemplateFieldMaxLengths[field];
  if ([...value].length > maxLength) {
    throw settingsValidationError(
      `${notificationTemplateLabels[type]}的${
        notificationTemplateFieldLabels[field]
      }不能超过 ${maxLength} 个字符。`,
      input,
      "INVALID_NOTIFICATION_TEMPLATE_LENGTH",
    );
  }

  const allowedVariables = new Set(
    notificationTemplateFieldVariables[type]?.[field] || [],
  );
  for (const match of value.matchAll(
    new RegExp(notificationTemplateVariablePattern.source, "g"),
  )) {
    if (!allowedVariables.has(match[1])) {
      throw settingsValidationError(
        `${notificationTemplateLabels[type]}的${
          notificationTemplateFieldLabels[field]
        }包含不支持的变量 {${match[1]}}。`,
        input,
        "INVALID_NOTIFICATION_TEMPLATE_VARIABLE",
      );
    }
  }
  return value;
}

function notificationTemplatesPayload() {
  const templates = {};
  for (const editor of elements.notificationTemplates) {
    const type = editor.dataset.notificationTemplate;
    templates[type] = Object.fromEntries(
      notificationTemplateFieldOrder.map((fieldName) => [
        fieldName,
        validateNotificationTemplateField(
          type,
          fieldName,
          notificationTemplateField(type, fieldName),
        ),
      ]),
    );
  }
  return templates;
}

function rememberNotificationTemplateSelection(field) {
  if (!field) {
    return;
  }
  appState.templateFocusedField = field;
  appState.templateSelection = {
    start: Number.isInteger(field.selectionStart)
      ? field.selectionStart
      : String(field.value || "").length,
    end: Number.isInteger(field.selectionEnd)
      ? field.selectionEnd
      : String(field.value || "").length,
  };
}

function insertNotificationTemplateVariable(editor, variableName) {
  const type = editor.dataset.notificationTemplate;
  let field =
    appState.templateFocusedField &&
    editor.contains(appState.templateFocusedField)
      ? appState.templateFocusedField
      : null;
  const fieldSupportsVariable = (candidate) =>
    candidate &&
    notificationTemplateFieldVariables[type]?.[
      candidate.dataset.templateField
    ]?.includes(variableName);
  if (!fieldSupportsVariable(field)) {
    field = notificationTemplateFieldElements(type).find(
      fieldSupportsVariable,
    );
  }
  if (!field) {
    return;
  }

  const currentValue = String(field.value || "");
  const selection = appState.templateSelection;
  const start = Math.min(
    Number.isInteger(selection.start) ? selection.start : currentValue.length,
    currentValue.length,
  );
  const end = Math.min(
    Math.max(
      start,
      Number.isInteger(selection.end) ? selection.end : start,
    ),
    currentValue.length,
  );
  const variable = `{${variableName}}`;
  field.value =
    currentValue.slice(0, start) +
    variable +
    currentValue.slice(end);
  const cursor = start + variable.length;
  field.dispatchEvent(new Event("input", { bubbles: true }));
  field.focus({ preventScroll: true });
  field.setSelectionRange(cursor, cursor);
  rememberNotificationTemplateSelection(field);
}

function notificationTemplateVariableButton(variableName) {
  const label =
    notificationTemplateVariableLabels[variableName] || variableName;
  return `
    <button
      class="template-variable"
      type="button"
      data-template-variable="${escapeHtml(variableName)}"
      aria-label="插入变量 {${escapeHtml(variableName)}}，${escapeHtml(label)}"
    >
      <span class="template-variable__code">{${escapeHtml(variableName)}}</span>
      <span class="template-variable__label">${escapeHtml(label)}</span>
    </button>
  `;
}

function renderNotificationTemplateVariableLists() {
  for (const editor of elements.notificationTemplates) {
    const type = editor.dataset.notificationTemplate;
    for (const list of editor.querySelectorAll(
      "[data-template-variable-list]",
    )) {
      const variables =
        list.dataset.templateVariableList === "shell"
          ? notificationTemplateShellVariables[type] || []
          : notificationTemplateLineVariables;
      list.innerHTML = variables
        .map(notificationTemplateVariableButton)
        .join("");
    }
  }
}

function focusSettingsError(error) {
  const code = error?.code || "";
  if (
    [
      "INVALID_NOTIFICATION_TEMPLATE",
      "INVALID_NOTIFICATION_TEMPLATE_VARIABLE",
      "INVALID_NOTIFICATION_TEMPLATE_LENGTH",
    ].includes(code)
  ) {
    const type =
      Object.keys(notificationTemplateLabels).find((key) =>
        error.message.includes(notificationTemplateLabels[key]),
      ) || "detailed";
    const fieldName =
      notificationTemplateFieldOrder.find((name) =>
        error.message.includes(notificationTemplateFieldLabels[name]),
      ) || "title";
    setSettingsTab("notification");
    openNotificationTemplateEditor(type, { focus: false });
    const field = notificationTemplateField(type, fieldName);
    const editor = field?.closest("[data-notification-template]");
    if (editor) {
      editor.open = true;
    }
    setFieldError(field, true, error.message);
    field?.scrollIntoView({
      block: "center",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
    field?.focus({ preventScroll: true });
    return;
  }

  const generalCodes = new Map([
    ["INVALID_CHECK_CRON", elements.checkCron],
    ["INVALID_STALE_COMPLETION_DAYS", elements.staleCompletionDays],
    ["INVALID_NOTIFICATION_WINDOW", elements.episodeNotificationWindow],
    [
      "INVALID_DISCOVERY_REMINDER_DURATION",
      elements.discoveryReminderDuration,
    ],
    ["INVALID_DISCOVERY_REMINDER_CRON", elements.discoveryReminderCron],
  ]);
  const proxyCodes = new Set([
    "INVALID_NOTIFICATION_PROXY",
    "INCOMPLETE_NOTIFICATION_PROXY",
  ]);
  const notificationFieldCodes = new Map([
    ["INVALID_BARK_KEY", ["bark", "key"]],
    ["INVALID_NTFY_TOPIC", ["ntfy", "topic"]],
    ["INVALID_NTFY_TOKEN", ["ntfy", "token"]],
    ["INVALID_TELEGRAM_TOKEN", ["telegram", "botToken"]],
    ["INVALID_TELEGRAM_CHAT_ID", ["telegram", "chatId"]],
    ["INVALID_WECOM_KEY", ["wecom", "key"]],
    ["INVALID_WECOM_APP_CORP_ID", ["wecomApp", "corpId"]],
    ["INVALID_WECOM_APP_SECRET", ["wecomApp", "secret"]],
    ["INVALID_WECOM_APP_AGENT_ID", ["wecomApp", "agentId"]],
    ["INVALID_WECOM_APP_TO_USER", ["wecomApp", "toUser"]],
    ["INVALID_DINGTALK_ACCESS_TOKEN", ["dingtalk", "accessToken"]],
    ["INVALID_DINGTALK_SECRET", ["dingtalk", "secret"]],
  ]);
  const accountCodes = new Map([
    ["INVALID_ACCOUNT_SYNC_CRON", elements.accountSyncCron],
  ]);
  const field =
    generalCodes.get(code) ||
    (proxyCodes.has(code) ? elements.proxySettings.url : null) ||
    accountCodes.get(code);
  if (generalCodes.has(code)) {
    setSettingsTab("general");
  } else if (proxyCodes.has(code)) {
    setSettingsTab("notification");
  } else if (accountCodes.has(code)) {
    setSettingsTab("account");
  }
  if (field) {
    setFieldError(field, true, error.message);
    field.focus();
    return;
  }

  if (code === "INCOMPLETE_NOTIFICATION_SETTINGS") {
    setSettingsTab("notification");
    const item = appState.notificationItems.find(
      (entry) => entry.enabled && !notificationItemConfigured(entry),
    );
    const missingField = notificationTypeDefinitions[item?.type]?.fields.find(
      (entry) =>
        entry.required &&
        !notificationFieldValue(item, entry).trim() &&
        !notificationFieldConfigured(item, entry),
    );
    const input =
      item && missingField
        ? notificationItemFieldInput(item.id, missingField.key)
        : null;
    if (input) {
      openNotificationEditor(item.id, { focus: false });
      setFieldError(input, true, error.message);
      input.scrollIntoView({
        block: "center",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
          .matches
          ? "auto"
          : "smooth",
      });
      input.focus({ preventScroll: true });
    }
    return;
  }

  const notificationTarget = notificationFieldCodes.get(code);
  if (notificationTarget) {
    setSettingsTab("notification");
    const [type, fieldKey] = notificationTarget;
    const candidates = appState.notificationItems.filter(
      (item) => item.type === type,
    );
    const item =
      candidates.find((entry) => {
        const targetField = notificationItemField(entry, fieldKey);
        return (
          targetField &&
          Boolean(notificationFieldValue(entry, targetField).trim())
        );
      }) ||
      candidates.find((entry) => entry.enabled) ||
      candidates[0];
    const input = item
      ? notificationItemFieldInput(item.id, fieldKey)
      : null;
    if (input) {
      openNotificationEditor(item.id, { focus: false });
      setFieldError(input, true, error.message);
      input.scrollIntoView({
        block: "center",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
          .matches
          ? "auto"
          : "smooth",
      });
      input.focus({ preventScroll: true });
    }
    return;
  }

  if (code.startsWith("INVALID_NOTIFICATION")) {
    setSettingsTab("notification");
  }
}

elements.openSettings.addEventListener("click", () => {
  const settings = appState.dashboard?.settings;
  const notifications = settings?.notifications || {};
  showNotificationOverview({ renderItems: false });
  setProxySettingsMetadata(notifications.proxy, { resetValues: true });
  renderNotificationItems(notifications.items);
  elements.checkCron.value = settings?.checkCron || DEFAULT_CHECK_CRON;
  elements.staleCompletionDays.value = String(
    settings?.staleCompletionDays ?? DEFAULT_STALE_COMPLETION_DAYS,
  );
  elements.episodeNotificationWindow.value = String(
    settings?.episodeNotificationWindowMinutes ??
      DEFAULT_EPISODE_NOTIFICATION_WINDOW_MINUTES,
  );
  setDiscoveryReminderDuration(
    settings?.discoveryReminderDurationMinutes ??
      DEFAULT_DISCOVERY_REMINDER_DURATION_MINUTES,
  );
  elements.discoveryReminderCron.value =
    settings?.discoveryReminderCron || DEFAULT_DISCOVERY_REMINDER_CRON;
  elements.accountSyncCron.value =
    settings?.accountSyncCron || DEFAULT_ACCOUNT_SYNC_CRON;
  setNotificationTemplateValues(settings?.notificationTemplates);
  elements.settingsForm
    .querySelectorAll("input, select, textarea")
    .forEach((input) => {
      setFieldError(input, false);
    });
  appState.templateFocusedField = null;
  setFormFeedback(elements.settingsFeedback);
  openDialog(elements.settingsDialog);
  elements.settingsDialog.querySelector(".dialog__body").scrollTop = 0;
  setSettingsTab("account", { focusFirstField: true });
  const run = newAccountRun();
  void loadAccountStatus({
    ...run,
    startLoginWhenSignedOut: false,
  });
});

elements.openEvents.addEventListener("click", () => {
  openDialog(elements.eventsDialog);
});

initializeNotificationTemplateEditors();
renderNotificationTemplateVariableLists();

elements.settingsTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    setSettingsTab(tab.dataset.settingsTab);
    elements.settingsDialog.querySelector(".dialog__body").scrollTop = 0;
  });
  tab.addEventListener("keydown", (event) => {
    let nextIndex = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % elements.settingsTabs.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex =
        (index - 1 + elements.settingsTabs.length) %
        elements.settingsTabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = elements.settingsTabs.length - 1;
    }
    if (nextIndex === null) {
      return;
    }
    event.preventDefault();
    const nextTab = elements.settingsTabs[nextIndex];
    setSettingsTab(nextTab.dataset.settingsTab, { focusTab: true });
    elements.settingsDialog.querySelector(".dialog__body").scrollTop = 0;
  });
});

for (const editor of elements.notificationTemplates) {
  const type = editor.dataset.notificationTemplate;
  const fields = notificationTemplateFieldElements(type);

  for (const field of fields) {
    field.addEventListener("focus", () => {
      rememberNotificationTemplateSelection(field);
    });
    for (const eventName of ["click", "keyup", "select"]) {
      field.addEventListener(eventName, () => {
        rememberNotificationTemplateSelection(field);
      });
    }
    field.addEventListener("input", () => {
      setFieldError(field, false);
      rememberNotificationTemplateSelection(field);
      refreshNotificationTemplateEditor(editor);
      setFormFeedback(elements.settingsFeedback);
    });
  }

  editor.querySelectorAll("[data-template-variable]").forEach((button) => {
    button.addEventListener("mousedown", (event) => {
      event.preventDefault();
    });
    button.addEventListener("click", () => {
      insertNotificationTemplateVariable(
        editor,
        button.dataset.templateVariable,
      );
    });
  });

  editor
    .querySelectorAll("[data-restore-template-field]")
    .forEach((button) => {
      button.addEventListener("click", () => {
        const field = notificationTemplateField(
          type,
          button.dataset.restoreTemplateField,
        );
        if (!field) {
          return;
        }
        field.value =
          notificationTemplateDefaults[type]?.[
            button.dataset.restoreTemplateField
          ] || "";
        setFieldError(field, false);
        appState.templateFocusedField = field;
        refreshNotificationTemplateEditor(editor);
        setFormFeedback(elements.settingsFeedback);
        field.focus();
      });
    });
}

elements.settingsForm.addEventListener("click", (event) => {
  const backButton = event.target.closest("[data-notification-back]");
  if (backButton) {
    showNotificationOverview({
      focusId: appState.activeNotificationId,
    });
    return;
  }

  const templateBack = event.target.closest(
    "[data-notification-template-back]",
  );
  if (templateBack) {
    showNotificationOverview({
      focusTemplateType: appState.activeNotificationTemplate,
    });
    return;
  }

  const editTemplate = event.target.closest(
    "[data-edit-notification-template]",
  );
  if (editTemplate) {
    openNotificationTemplateEditor(
      editTemplate.dataset.editNotificationTemplate,
    );
    return;
  }

  const editButton = event.target.closest("[data-edit-notification]");
  if (editButton) {
    const card = editButton.closest("[data-notification-id]");
    if (card) {
      openNotificationEditor(card.dataset.notificationId);
    }
    return;
  }

  const moveButton = event.target.closest("[data-move-notification]");
  if (moveButton) {
    const card = moveButton.closest("[data-notification-id]");
    const itemId = card?.dataset.notificationId;
    const direction = moveButton.dataset.moveNotification;
    const index = appState.notificationItems.findIndex(
      (item) => item.id === itemId,
    );
    if (
      index < 0 ||
      !["up", "down"].includes(direction) ||
      moveButton.disabled
    ) {
      return;
    }
    const nextIndex = direction === "up" ? index - 1 : index + 1;
    if (reorderNotificationItem(itemId, nextIndex, { focus: false })) {
      const nextButton = elements.notificationItems.querySelector(
        `[data-notification-id="${itemId}"] [data-move-notification="${direction}"]`,
      );
      const fallbackButton = elements.notificationItems.querySelector(
        `[data-notification-id="${itemId}"] [data-notification-drag-handle]`,
      );
      (nextButton?.disabled ? fallbackButton : nextButton)?.focus();
    }
    return;
  }

  const deleteButton = event.target.closest("[data-delete-notification]");
  if (deleteButton) {
    const card = deleteButton.closest("[data-notification-id]");
    const item = appState.notificationItems.find(
      (entry) => entry.id === card?.dataset.notificationId,
    );
    if (!item) {
      return;
    }
    const displayLabel = notificationItemDisplayLabel(item);
    if (
      !window.confirm(
        `确定删除通知渠道“${displayLabel}”吗？保存设置后生效。`,
      )
    ) {
      return;
    }
    appState.notificationItems = appState.notificationItems.filter(
      (entry) => entry.id !== item.id,
    );
    renderNotificationItems(appState.notificationItems);
    setFormFeedback(elements.settingsFeedback, "已删除通知渠道，保存后生效。");
    elements.addNotification.focus();
    return;
  }

  const button = event.target.closest("[data-toggle-secret]");
  if (!button) {
    return;
  }
  const input = document.getElementById(button.dataset.toggleSecret);
  if (!input) {
    return;
  }
  setSecretInputVisibility(input, input.type === "password");
});

elements.saveAccessCredentials.addEventListener("click", () => {
  void saveAccessCredentials();
});

elements.logoutAccess.addEventListener("click", async () => {
  setFormFeedback(elements.accessSecurityFeedback);
  setButtonBusy(elements.logoutAccess, true, "退出中…");
  try {
    await requestJson("/api/access/logout", {
      method: "POST",
      body: "{}",
    });
    window.location.assign("/login");
  } catch (error) {
    setFormFeedback(elements.accessSecurityFeedback, error.message);
    setButtonBusy(elements.logoutAccess, false);
  }
});

elements.checkSystemUpdate.addEventListener("click", () => {
  void checkSystemUpdate();
});

for (const input of [
  elements.accessAccount,
  elements.accessUsername,
  elements.accessCurrentPassword,
  elements.accessNewPassword,
  elements.accessConfirmPassword,
]) {
  input.addEventListener("input", () => {
    setFieldError(input, false);
    setFormFeedback(elements.accessSecurityFeedback);
  });
}

elements.checkCron.addEventListener("input", () => {
  setFieldError(elements.checkCron, false);
  setFormFeedback(elements.settingsFeedback);
});

elements.proxySettings.enabled.addEventListener("change", () => {
  syncProxySettings();
  setFormFeedback(elements.settingsFeedback);
});

elements.proxySettings.url.addEventListener("input", () => {
  setFieldError(elements.proxySettings.url, false);
  setFormFeedback(elements.settingsFeedback);
});

elements.discoveryReminderDuration.addEventListener("input", () => {
  setFieldError(elements.discoveryReminderDuration, false);
  syncDiscoveryReminderFields();
  setFormFeedback(elements.settingsFeedback);
});

elements.discoveryReminderCron.addEventListener("input", () => {
  setFieldError(elements.discoveryReminderCron, false);
  setFormFeedback(elements.settingsFeedback);
});

elements.discoveryReminderUnit.addEventListener("change", () => {
  const previousMultiplier = Number(
    elements.discoveryReminderUnit.dataset.minutesPerUnit,
  );
  const value = Number(elements.discoveryReminderDuration.value);
  const nextMultiplier =
    discoveryReminderUnitMinutes[elements.discoveryReminderUnit.value];
  if (
    Number.isFinite(previousMultiplier) &&
    Number.isFinite(value) &&
    Number.isFinite(nextMultiplier) &&
    nextMultiplier > 0
  ) {
    elements.discoveryReminderDuration.value = String(
      (value * previousMultiplier) / nextMultiplier,
    );
  }
  syncDiscoveryReminderFields();
  setFormFeedback(elements.settingsFeedback);
});

elements.proxySettings.clear.addEventListener("change", () => {
  if (elements.proxySettings.clear.checked) {
    elements.proxySettings.enabled.checked = false;
    setFieldError(elements.proxySettings.url, false);
  }
  syncProxySettings();
  setFormFeedback(elements.settingsFeedback);
});

for (const input of elements.proxyChannelInputs) {
  input.addEventListener("change", () => {
    setFormFeedback(elements.settingsFeedback);
  });
}

elements.addNotification.addEventListener("click", () => {
  const type = elements.notificationType.value;
  const item = createNotificationItem(type);
  if (!item) {
    return;
  }
  setFormFeedback(elements.settingsFeedback);
  openNotificationEditor(item.id);
});

elements.settingsForm.addEventListener("input", (event) => {
  const nameInput = event.target.closest("[data-notification-name]");
  if (nameInput) {
    const panel = nameInput.closest("[data-notification-id]");
    const item = appState.notificationItems.find(
      (entry) => entry.id === panel?.dataset.notificationId,
    );
    if (!item) {
      return;
    }
    item.name = normalizeNotificationNameInput(nameInput);
    const heading = panel.querySelector(
      ".notification-channel-editor__identity h3",
    );
    if (heading) {
      heading.textContent = notificationItemDisplayLabel(item);
    }
    setFormFeedback(elements.settingsFeedback);
    return;
  }

  const input = event.target.closest("[data-notification-field]");
  if (!input) {
    return;
  }
  const card = input.closest("[data-notification-id]");
  const item = appState.notificationItems.find(
    (entry) => entry.id === card?.dataset.notificationId,
  );
  const field = item
    ? notificationItemField(item, input.dataset.notificationField)
    : null;
  if (!item || !field) {
    return;
  }
  item.values[field.key] = input.value;
  input.required =
    field.required &&
    !notificationFieldConfigured(item, field) &&
    !input.value.trim();
  setFieldError(input, false);
  syncNotificationItemStatus(item.id);
  setFormFeedback(elements.settingsFeedback);
});

elements.settingsForm.addEventListener("change", (event) => {
  const toggle = event.target.closest("[data-notification-enabled]");
  if (!toggle) {
    return;
  }
  const card = toggle.closest("[data-notification-id]");
  const item = appState.notificationItems.find(
    (entry) => entry.id === card?.dataset.notificationId,
  );
  if (!item) {
    return;
  }
  item.enabled = toggle.checked;
  syncNotificationItemStatus(item.id);
  setFormFeedback(elements.settingsFeedback);
});

elements.notificationItems.addEventListener("pointerdown", (event) => {
  const handle = event.target.closest("[data-notification-drag-handle]");
  if (!handle) {
    return;
  }
  startNotificationDrag(event, handle);
});

elements.notificationItems.addEventListener("pointermove", (event) => {
  moveNotificationDrag(event);
});

elements.notificationItems.addEventListener("pointerup", (event) => {
  finishNotificationDrag(event);
});

elements.notificationItems.addEventListener("pointercancel", (event) => {
  finishNotificationDrag(event, { cancelled: true });
});

elements.notificationItems.addEventListener("keydown", (event) => {
  const handle = event.target.closest("[data-notification-drag-handle]");
  if (!handle) {
    return;
  }
  const card = handle.closest("[data-notification-id]");
  const itemId = card?.dataset.notificationId;
  const index = appState.notificationItems.findIndex(
    (item) => item.id === itemId,
  );
  if (index < 0) {
    return;
  }
  let nextIndex = null;
  if (event.key === "ArrowUp") {
    nextIndex = Math.max(0, index - 1);
  } else if (event.key === "ArrowDown") {
    nextIndex = Math.min(
      appState.notificationItems.length - 1,
      index + 1,
    );
  } else if (event.key === "Home") {
    nextIndex = 0;
  } else if (event.key === "End") {
    nextIndex = appState.notificationItems.length - 1;
  }
  if (nextIndex === null) {
    return;
  }
  event.preventDefault();
  reorderNotificationItem(itemId, nextIndex);
});

function generalSettingsPayload() {
  const checkCron = elements.checkCron.value.trim().replace(/\s+/g, " ");
  if (checkCron.split(" ").filter(Boolean).length !== 5) {
    throw settingsValidationError(
      "自动检查计划需要使用 5 段 Cron 表达式。",
      elements.checkCron,
    );
  }
  const staleCompletionDays = Number(elements.staleCompletionDays.value);
  if (
    !Number.isInteger(staleCompletionDays) ||
    staleCompletionDays < 1 ||
    staleCompletionDays > 3650
  ) {
    throw settingsValidationError(
      "无更新自动停更期限需要在 1 到 3650 天之间。",
      elements.staleCompletionDays,
    );
  }
  const episodeNotificationWindowMinutes = Number(
    elements.episodeNotificationWindow.value,
  );
  if (
    !episodeNotificationWindowOptions.has(
      episodeNotificationWindowMinutes,
    )
  ) {
    throw settingsValidationError(
      "请选择支持的加集提醒汇总窗口。",
      elements.episodeNotificationWindow,
    );
  }
  const discoveryDurationValue = Number(
    elements.discoveryReminderDuration.value,
  );
  const discoveryUnitMultiplier =
    discoveryReminderUnitMinutes[elements.discoveryReminderUnit.value];
  if (
    !Number.isFinite(discoveryDurationValue) ||
    discoveryDurationValue < 0 ||
    !Number.isFinite(discoveryUnitMultiplier)
  ) {
    throw settingsValidationError(
      "持续提醒时长需要填写不小于 0 的数字。",
      elements.discoveryReminderDuration,
    );
  }
  const exactDiscoveryMinutes =
    discoveryDurationValue * discoveryUnitMultiplier;
  const discoveryReminderDurationMinutes =
    Math.round(exactDiscoveryMinutes);
  if (
    Math.abs(exactDiscoveryMinutes - discoveryReminderDurationMinutes) >
      0.000001 ||
    discoveryReminderDurationMinutes < 0 ||
    discoveryReminderDurationMinutes > 43_200
  ) {
    throw settingsValidationError(
      "持续提醒时长需要在 0 到 30 天之间，并精确到分钟。",
      elements.discoveryReminderDuration,
    );
  }
  const discoveryReminderCron = elements.discoveryReminderCron.value
    .replace(/\s+/g, " ")
    .trim();
  if (!discoveryReminderCron || discoveryReminderCron.split(" ").length !== 5) {
    throw settingsValidationError(
      "提醒频率需要使用有效的 5 段 Cron 表达式。",
      elements.discoveryReminderCron,
    );
  }

  return {
    checkCron,
    staleCompletionDays,
    episodeNotificationWindowMinutes,
    discoveryReminderDurationMinutes,
    discoveryReminderCron,
  };
}

function notificationItemsPayload() {
  return appState.notificationItems.map((item) => {
    const definition = notificationTypeDefinitions[item.type];
    const payload = {
      id: item.id,
      type: item.type,
      name: String(item.name || "").trim(),
      enabled: item.enabled,
    };
    for (const field of definition.fields) {
      const value = notificationFieldValue(item, field).trim();
      const input = notificationItemFieldInput(item.id, field.key);
      if (
        !value &&
        field.required &&
        !notificationFieldConfigured(item, field)
      ) {
        if (item.enabled) {
          throw settingsValidationError(
            `启用${notificationChannelLabels[item.type]}前请填写${
              field.label
            }。`,
            input,
            "INCOMPLETE_NOTIFICATION_SETTINGS",
          );
        }
        continue;
      }
      if (!value) {
        continue;
      }
      const validationMessage = field.validate?.(value) || "";
      if (validationMessage) {
        throw settingsValidationError(
          validationMessage,
          input,
          "INVALID_NOTIFICATION_SETTINGS",
        );
      }
      payload[field.key] =
        item.type === "wecomApp" && field.key === "toUser"
          ? value.split(/[|,，\s]+/).filter(Boolean).join("|")
          : value;
    }
    return payload;
  });
}

function notificationSettingsPayload() {
  const proxySettings = elements.proxySettings;
  const proxyClear = proxySettings.clear.checked;
  const proxyEnabled = proxySettings.enabled.checked && !proxyClear;
  const proxyUrl = proxySettings.url.value.trim();
  const proxyChannels = Object.fromEntries(
    elements.proxyChannelInputs.map((input) => [
      input.dataset.proxyChannel,
      input.checked,
    ]),
  );
  if (!proxyClear && proxyUrl) {
    let proxyEndpoint;
    try {
      proxyEndpoint = new URL(proxyUrl);
    } catch {
      throw settingsValidationError(
        "代理地址格式不正确，请填写完整的 http:// 或 https:// 地址。",
        proxySettings.url,
      );
    }
    if (
      !["http:", "https:"].includes(proxyEndpoint.protocol) ||
      !proxyEndpoint.hostname ||
      proxyEndpoint.pathname !== "/" ||
      proxyEndpoint.search ||
      proxyEndpoint.hash
    ) {
      throw settingsValidationError(
        "代理仅支持 http:// 或 https:// 地址，且不要包含路径或查询参数。",
        proxySettings.url,
      );
    }
  }
  if (
    !proxyClear &&
    proxyEnabled &&
    !proxyUrl &&
    !proxySettings.configured
  ) {
    throw settingsValidationError(
      "启用通知代理前请填写代理地址。",
      proxySettings.url,
    );
  }
  if (
    !proxyClear &&
    proxyEnabled &&
    !Object.values(proxyChannels).some(Boolean)
  ) {
    throw settingsValidationError(
      "启用通知代理前请至少选择一个通知渠道。",
      proxySettings.url,
    );
  }

  return {
    notifications: {
      items: notificationItemsPayload(),
      proxy: proxyClear
        ? { clear: true }
        : {
            enabled: proxyEnabled,
            ...(proxyUrl ? { url: proxyUrl } : {}),
            channels: proxyChannels,
          },
    },
    notificationTemplates: notificationTemplatesPayload(),
  };
}

function accountSettingsPayload() {
  const accountSyncCron = elements.accountSyncCron.value
    .trim()
    .replace(/\s+/g, " ");
  if (accountSyncCron.split(" ").filter(Boolean).length !== 5) {
    throw settingsValidationError(
      "账号自动同步计划需要使用 5 段 Cron 表达式。",
      elements.accountSyncCron,
      "INVALID_ACCOUNT_SYNC_CRON",
    );
  }
  return { accountSyncCron };
}

function settingsPayload() {
  switch (appState.settingsTab) {
    case "notification":
      return notificationSettingsPayload();
    case "account":
      return accountSettingsPayload();
    default:
      return generalSettingsPayload();
  }
}

async function saveSettings({ closeAfter = true } = {}) {
  setFormFeedback(elements.settingsFeedback);
  elements.settingsForm
    .querySelectorAll("input, select, textarea")
    .forEach((input) => {
      setFieldError(input, false);
    });
  let payload;
  try {
    payload = settingsPayload();
  } catch (error) {
    setFormFeedback(elements.settingsFeedback, error.message);
    if (error.field) {
      setFieldError(error.field, true, error.message);
      error.field.focus();
    }
    return false;
  }

  const savedTab = appState.settingsTab;
  setButtonBusy(elements.saveSettings, true, "保存中…");
  try {
    const result = await requestJson("/api/settings", {
      method: "PATCH",
      body: JSON.stringify(payload),
      timeoutMs: SETTINGS_REQUEST_TIMEOUT_MS,
    });
    const savedSettings = result.settings || {};
    if (savedTab === "general") {
      elements.staleCompletionDays.value = String(
        savedSettings.staleCompletionDays ??
          DEFAULT_STALE_COMPLETION_DAYS,
      );
      elements.checkCron.value =
        savedSettings.checkCron || DEFAULT_CHECK_CRON;
      elements.episodeNotificationWindow.value = String(
        savedSettings.episodeNotificationWindowMinutes ??
          DEFAULT_EPISODE_NOTIFICATION_WINDOW_MINUTES,
      );
      setDiscoveryReminderDuration(
        savedSettings.discoveryReminderDurationMinutes ??
          DEFAULT_DISCOVERY_REMINDER_DURATION_MINUTES,
      );
      elements.discoveryReminderCron.value =
        savedSettings.discoveryReminderCron ||
        DEFAULT_DISCOVERY_REMINDER_CRON;
    } else if (savedTab === "notification") {
      setProxySettingsMetadata(
        savedSettings.notifications?.proxy,
        { resetValues: true },
      );
      renderNotificationItems(savedSettings.notifications?.items);
      setNotificationTemplateValues(
        savedSettings.notificationTemplates,
      );
    } else if (savedTab === "account") {
      elements.accountSyncCron.value =
        savedSettings.accountSyncCron || DEFAULT_ACCOUNT_SYNC_CRON;
    }
    if (appState.dashboard) {
      appState.dashboard.settings = {
        ...appState.dashboard.settings,
        ...savedSettings,
      };
      renderDashboard();
    }
    setFormFeedback(
      elements.settingsFeedback,
      result.message || "设置已保存。",
      "success",
    );
    showToast(result.message || "设置已保存。");
    if (closeAfter) {
      closeDialog(elements.settingsDialog);
    }
    void loadDashboard({ silent: true });
    return true;
  } catch (error) {
    const message =
      error.code === "REQUEST_TIMEOUT"
        ? "保存请求超时，设置可能已经保存，请刷新页面确认。"
        : error.message;
    setFormFeedback(elements.settingsFeedback, message);
    focusSettingsError(error);
    return false;
  } finally {
    setButtonBusy(elements.saveSettings, false);
    setSettingsTab(appState.settingsTab);
  }
}

elements.settingsForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (appState.settingsTab === "security") {
    await saveAccessCredentials();
    return;
  }
  if (appState.settingsTab === "system") {
    return;
  }
  await saveSettings();
});

elements.testNotifications.addEventListener("click", async () => {
  setSettingsTab("notification");
  setFormFeedback(elements.settingsFeedback);
  setButtonBusy(elements.testNotifications, true, "发送中…");
  try {
    const saved = await saveSettings({ closeAfter: false });
    if (!saved) {
      return;
    }
    const payload = await requestJson("/api/notifications/test", {
      method: "POST",
      body: "{}",
      timeoutMs: SCREENSHOT_ANALYZE_TIMEOUT_MS,
    });
    setFormFeedback(
      elements.settingsFeedback,
      payload.message || "测试通知已发送。",
      payload.ok ? "success" : "error",
    );
    showToast(
      payload.message || "测试通知已发送。",
      payload.ok ? "success" : "error",
    );
  } catch (error) {
    setFormFeedback(elements.settingsFeedback, error.message);
    showToast(error.message, "error");
  } finally {
    setButtonBusy(elements.testNotifications, false);
  }
});

elements.seasonShareInput.addEventListener("input", () => {
  setFieldError(elements.seasonShareInput, false);
  setFormFeedback(elements.seasonFeedback);
});

elements.seasonForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const input = elements.seasonShareInput.value.trim();
  setFieldError(elements.seasonShareInput, false);
  setFormFeedback(elements.seasonFeedback);
  if (!input) {
    setFieldError(elements.seasonShareInput, true);
    setFormFeedback(elements.seasonFeedback, "请先粘贴另一季的分享链接或剧集 ID。");
    elements.seasonShareInput.focus();
    return;
  }
  if (!appState.activeSubscriptionId) {
    return;
  }

  setButtonBusy(elements.seasonSubmit, true, "正在校验…");
  try {
    const payload = await requestJson(
      `/api/subscriptions/${encodeURIComponent(
        appState.activeSubscriptionId,
      )}/seasons`,
      {
        method: "POST",
        body: JSON.stringify({ input }),
        timeoutMs: LONG_ACTION_TIMEOUT_MS,
      },
    );
    closeDialog(elements.seasonDialog);
    showToast(payload.message);
    await loadDashboard({ silent: true });
    focusSubscriptionAction(appState.activeSubscriptionId, "add-season");
  } catch (error) {
    setFieldError(elements.seasonShareInput, true);
    setFormFeedback(elements.seasonFeedback, error.message);
    elements.seasonShareInput.focus();
  } finally {
    setButtonBusy(elements.seasonSubmit, false);
  }
});

elements.statusForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!appState.activeSubscriptionId) {
    return;
  }
  const status =
    elements.statusForm.querySelector(
      'input[name="seriesStatus"]:checked',
    )?.value || "";
  if (!["auto", "updating", "completed", "unknown"].includes(status)) {
    setFormFeedback(elements.statusFeedback, "请选择要切换的系列状态。");
    return;
  }

  setFormFeedback(elements.statusFeedback);
  setButtonBusy(elements.statusSubmit, true, "保存中…");
  try {
    const payload = await requestJson(
      `/api/subscriptions/${encodeURIComponent(
        appState.activeSubscriptionId,
      )}/status`,
      {
        method: "PATCH",
        body: JSON.stringify({ status }),
      },
    );
    closeDialog(elements.statusDialog);
    showToast(payload.message);
    await loadDashboard({ silent: true });
    focusSubscriptionAction(appState.activeSubscriptionId, "status");
  } catch (error) {
    setFormFeedback(elements.statusFeedback, error.message);
  } finally {
    setButtonBusy(elements.statusSubmit, false);
  }
});

elements.deleteForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!appState.activeSubscriptionId) {
    return;
  }
  setFormFeedback(elements.deleteFeedback);
  setButtonBusy(elements.deleteSubmit, true, "正在删除…");
  try {
    closeDialog(elements.deleteDialog);
    library.delayDelete([appState.activeSubscriptionId]);
  } catch (error) {
    setFormFeedback(elements.deleteFeedback, error.message);
  } finally {
    setButtonBusy(elements.deleteSubmit, false);
  }
});

document.addEventListener("click", (event) => {
  const closeButton = event.target.closest("[data-close-dialog]");
  if (closeButton) {
    closeDialog(document.getElementById(closeButton.dataset.closeDialog));
    return;
  }
  for (const dialog of document.querySelectorAll("dialog[open]")) {
    if (event.target === dialog) {
      closeDialog(dialog);
    }
  }
});

for (const input of elements.settingsForm.querySelectorAll(
  "input, select, textarea",
)) {
  input.addEventListener("input", () => {
    setFieldError(input, false);
    setFormFeedback(elements.settingsFeedback);
  });
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    refreshDashboardAfterPageEvent();
    return;
  }
  clearDashboardRefreshTimer();
  clearTimeout(appState.dashboardRefresh.eventTimer);
  appState.dashboardRefresh.eventTimer = null;
});

window.addEventListener("focus", refreshDashboardAfterPageEvent);
window.addEventListener("online", refreshDashboardAfterPageEvent);
window.addEventListener("pageshow", refreshDashboardAfterPageEvent);
window.addEventListener("pagehide", () => {
  clearDashboardRefreshTimer();
  clearTimeout(appState.dashboardRefresh.eventTimer);
  appState.dashboardRefresh.eventTimer = null;
});

resetSeriesSearch();
renderAccessIdentity();
import { createLibrary } from './workspace.js';
const library = createLibrary({ requestJson, escapeHtml, showToast, renderDashboard, loadDashboard, appState });
void loadAccessSecurityStatus();
void loadDashboard().then(() => {
  scheduleDashboardRefresh();
  watchBatchCheck();
  const pageUrl = new URL(window.location.href);
  if (pageUrl.searchParams.get("settings") === "1") {
    elements.openSettings.click();
    pageUrl.searchParams.delete("settings");
    history.replaceState(null, "", `${pageUrl.pathname}${pageUrl.search}${pageUrl.hash}`);
  }
});
