import fs from "node:fs/promises";
import http from "node:http";
import { gzip } from "node:zlib";
import { promisify } from "node:util";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  APP_NAME,
  DEFAULT_HOST,
  DEFAULT_PORT,
} from "./src/constants.js";
import { AccountService } from "./src/account.js";
import { AccountSyncService } from "./src/account-sync.js";
import { AccessAuthService } from "./src/access-auth.js";
import { AppDiscoveryService } from "./src/app-discovery.js";
import { CatalogService } from "./src/catalog.js";
import { ImageCache } from "./src/image-cache.js";
import { ReminderService } from "./src/monitor.js";
import { workspace, calendarFeed } from './src/workspace.js';
import { RankingsService } from "./src/rankings.js";
import { UpstreamRequestScheduler } from "./src/request-scheduler.js";
import { ScreenshotImportService } from "./src/screenshot-import.js";
import { SystemLogStore } from "./src/system-log.js";
import { TelegramBotService } from "./src/telegram-bot.js";
import {
  SqliteStateStore,
  databaseFileForStateFile,
} from "./src/store.js";
import { UpdateChecker } from "./src/update-checker.js";

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(ROOT_DIR, "public");
const MAX_JSON_BYTES = 64 * 1024;
const MAX_SCREENSHOT_BYTES = 8 * 1024 * 1024;
const MAX_ACCOUNT_IMPORT_SERIES = 20;
const PUBLIC_API_PATHS = new Set([
  "/api/access/status",
  "/api/access/login",
  "/api/access/logout",
]);
const PROTECTED_PAGE_PATHS = new Set([
  "/",
  "/index.html",
  "/logs",
  "/logs.html",
  "/calendar",
  "/calendar.html",
  "/rankings",
  "/rankings.html",
  "/filters",
  "/filters.html",
]);
const STATIC_FILES = new Map([
  ["/", { file: "index.html", type: "text/html; charset=utf-8" }],
  ["/index.html", { file: "index.html", type: "text/html; charset=utf-8" }],
  ["/logs", { file: "logs.html", type: "text/html; charset=utf-8" }],
  ["/logs.html", { file: "logs.html", type: "text/html; charset=utf-8" }],
  ["/calendar", { file: "calendar.html", type: "text/html; charset=utf-8" }],
  [
    "/calendar.html",
    { file: "calendar.html", type: "text/html; charset=utf-8" },
  ],
  ["/rankings", { file: "rankings.html", type: "text/html; charset=utf-8" }],
  [
    "/rankings.html",
    { file: "rankings.html", type: "text/html; charset=utf-8" },
  ],
  ["/filters", { file: "filters.html", type: "text/html; charset=utf-8" }],
  [
    "/filters.html",
    { file: "filters.html", type: "text/html; charset=utf-8" },
  ],
  ["/login", { file: "login.html", type: "text/html; charset=utf-8" }],
  ["/login.html", { file: "login.html", type: "text/html; charset=utf-8" }],
  [
    "/login.js",
    { file: "login.js", type: "text/javascript; charset=utf-8" },
  ],
  ["/styles.css", { file: "styles.css", type: "text/css; charset=utf-8" }],
  [
    "/calendar.css",
    { file: "calendar.css", type: "text/css; charset=utf-8" },
  ],
  [
    "/theme.js",
    { file: "theme.js", type: "text/javascript; charset=utf-8" },
  ],
  [
    "/workspace.js",
    { file: "workspace.js", type: "text/javascript; charset=utf-8" },
  ],
  [
    "/app.js",
    { file: "app.js", type: "text/javascript; charset=utf-8" },
  ],
  [
    "/cover-image.js",
    { file: "cover-image.js", type: "text/javascript; charset=utf-8" },
  ],
  [
    "/synopsis-dialog.js",
    { file: "synopsis-dialog.js", type: "text/javascript; charset=utf-8" },
  ],
  [
    "/logs.js",
    { file: "logs.js", type: "text/javascript; charset=utf-8" },
  ],
  [
    "/calendar.js",
    { file: "calendar.js", type: "text/javascript; charset=utf-8" },
  ],
  [
    "/calendar-events.js",
    {
      file: "calendar-events.js",
      type: "text/javascript; charset=utf-8",
    },
  ],
  [
    "/calendar-filters.js",
    {
      file: "calendar-filters.js",
      type: "text/javascript; charset=utf-8",
    },
  ],
  [
    "/calendar-reservations.js",
    {
      file: "calendar-reservations.js",
      type: "text/javascript; charset=utf-8",
    },
  ],
  [
    "/calendar-schedule.js",
    {
      file: "calendar-schedule.js",
      type: "text/javascript; charset=utf-8",
    },
  ],
  [
    "/rankings.js",
    { file: "rankings.js", type: "text/javascript; charset=utf-8" },
  ],
  [
    "/filters.js",
    { file: "filters.js", type: "text/javascript; charset=utf-8" },
  ],
  [
    "/scroll-controls.js",
    { file: "scroll-controls.js", type: "text/javascript; charset=utf-8" },
  ],
  [
    "/pwa.js",
    { file: "pwa.js", type: "text/javascript; charset=utf-8" },
  ],
  [
    "/sw.js",
    { file: "sw.js", type: "text/javascript; charset=utf-8" },
  ],
  [
    "/manifest.webmanifest",
    {
      file: "manifest.webmanifest",
      type: "application/manifest+json; charset=utf-8",
    },
  ],
  [
    "/assets/panda-drama-assistant-icon.svg",
    { file: "assets/panda-drama-assistant-icon.svg", type: "image/svg+xml" },
  ],
  [
    "/assets/panda-drama-assistant-icon.png",
    { file: "assets/panda-drama-assistant-icon.png", type: "image/png" },
  ],
  [
    "/assets/pwa-icon-192.png",
    { file: "assets/pwa-icon-192.png", type: "image/png" },
  ],
  [
    "/assets/pwa-icon-512.png",
    { file: "assets/pwa-icon-512.png", type: "image/png" },
  ],
  [
    "/assets/pwa-icon-maskable-512.png",
    { file: "assets/pwa-icon-maskable-512.png", type: "image/png" },
  ],
  [
    "/assets/apple-touch-icon.png",
    { file: "assets/apple-touch-icon.png", type: "image/png" },
  ],
]);

function securityHeaders(contentType) {
  // Codex's built-in browser annotation overlay injects an unstamped style
  // element into HTML pages, so only document responses allow inline styles.
  const inlineStyleSource = contentType.startsWith("text/html")
    ? " 'unsafe-inline'"
    : "";
  return {
    "content-type": contentType,
    "x-content-type-options": "nosniff",
    "x-frame-options": "DENY",
    "referrer-policy": "no-referrer",
    "permissions-policy": "camera=(), microphone=(), geolocation=()",
    "cross-origin-opener-policy": "same-origin",
    "content-security-policy":
      `default-src 'self'; img-src 'self' data: blob: https:; style-src 'self'${inlineStyleSource}; script-src 'self'; connect-src 'self'; manifest-src 'self'; worker-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'`,
  };
}

const compress = promisify(gzip);
function acceptsGzip(request) {
  return (request.headers['accept-encoding'] || '').split(',').some(token => {
    const [name, quality] = token.trim().toLowerCase().split(';');
    return name === 'gzip' && (!quality || Number(quality.trim().split('=')[1]) > 0);
  });
}

function sendJson(response, statusCode, body, extraHeaders = {}) {
  const json = JSON.stringify(body);
  const headers = {
    ...securityHeaders("application/json; charset=utf-8"),
    "cache-control": "no-store",
    ...extraHeaders,
  };
  if (json?.length >= 4096 && acceptsGzip(response.req)) {
    gzip(json, {level: 3}, (error, bytes) => {
      if (response.destroyed) return;
      if (!error) headers['content-encoding'] = 'gzip';
      response.writeHead(statusCode, headers);
      response.end(error ? json : bytes);
    });
    return;
  }
  response.writeHead(statusCode, headers);
  response.end(json);
}

function sendRedirect(response, location) {
  response.writeHead(302, {
    ...securityHeaders("text/plain; charset=utf-8"),
    "cache-control": "no-store",
    location,
  });
  response.end("正在跳转。");
}

function safeNextPath(value, fallback = "/") {
  const next = String(value || "").trim();
  if (
    !next.startsWith("/") ||
    next.startsWith("//") ||
    next.includes("\\") ||
    /[\u0000-\u001f\u007f]/.test(next)
  ) {
    return fallback;
  }
  try {
    const url = new URL(next, "http://localhost");
    if (url.origin !== "http://localhost") {
      return fallback;
    }
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}

function sendLogFile(response, statusCode, file) {
  const content = Buffer.isBuffer(file.content)
    ? file.content
    : Buffer.from(file.content, "utf8");
  const fileName = String(file.fileName || "hongguo-events-all.jsonl")
    .replace(/[^A-Za-z0-9._-]/g, "_");
  response.writeHead(statusCode, {
    ...securityHeaders("text/plain; charset=utf-8"),
    "cache-control": "no-store",
    "content-disposition": `inline; filename="${fileName}"`,
    "content-length": content.length,
  });
  response.end(content);
}

function sendPng(response, statusCode, content) {
  const buffer = Buffer.isBuffer(content) ? content : Buffer.from(content);
  response.writeHead(statusCode, {
    ...securityHeaders("image/png"),
    "cache-control": "no-store",
    "content-length": buffer.length,
  });
  response.end(buffer);
}

function sendCoverImage(response, request, image) {
  const content = Buffer.isBuffer(image?.image)
    ? image.image
    : Buffer.from(image?.image || []);
  if (!content.length) {
    const error = new Error("封面图片内容为空。");
    error.statusCode = 502;
    error.code = "COVER_EMPTY";
    throw error;
  }

  const contentType = String(image?.contentType || "");
  if (!contentType.startsWith("image/")) {
    const error = new Error("封面图片格式无效。");
    error.statusCode = 502;
    error.code = "COVER_CONTENT_TYPE_INVALID";
    throw error;
  }

  const etagSource = String(image?.etag || "").replaceAll('"', "");
  const etag = etagSource ? `"${etagSource}"` : "";
  const headers = {
    ...securityHeaders(contentType),
    "cache-control": "public, max-age=31536000, immutable",
    ...(etag ? { etag } : {}),
  };
  const ifNoneMatch = String(request.headers["if-none-match"] || "");
  if (etag && ifNoneMatch.split(",").map((value) => value.trim()).includes(etag)) {
    response.writeHead(304, headers);
    response.end();
    return;
  }

  response.writeHead(200, {
    ...headers,
    "content-length": content.length,
  });
  response.end(content);
}

function sendError(response, error) {
  const statusCode =
    Number.isInteger(error?.statusCode) && error.statusCode >= 400
      ? error.statusCode
      : 500;
  if (statusCode >= 500) {
    console.error(error);
  }
  response.writeHead(statusCode, {
    ...securityHeaders("application/json; charset=utf-8"),
    "cache-control": "no-store",
    ...(error?.retryAfterSeconds
      ? { "retry-after": String(error.retryAfterSeconds) }
      : {}),
  });
  response.end(
    JSON.stringify({
      error: {
        code: error?.code || "INTERNAL_ERROR",
        message:
          statusCode >= 500 && !error?.statusCode
            ? "服务处理失败，请稍后重试。"
            : error?.message || "请求处理失败。",
        ...(error?.retryAfterSeconds
          ? { retryAfterSeconds: error.retryAfterSeconds }
          : {}),
        ...(error?.subscriptionId
          ? { subscriptionId: String(error.subscriptionId) }
          : {}),
        ...(error?.seriesTitle
          ? { seriesTitle: String(error.seriesTitle) }
          : {}),
      },
    }),
  );
}

async function readJsonBody(request, limit = MAX_JSON_BYTES) {
  const contentType = String(request.headers["content-type"] || "");
  if (!contentType.toLowerCase().startsWith("application/json")) {
    const error = new Error("请求必须使用 application/json。");
    error.statusCode = 415;
    error.code = "UNSUPPORTED_MEDIA_TYPE";
    throw error;
  }

  const contentLength = Number(request.headers["content-length"] || 0);
  if (contentLength > limit) {
    const error = new Error("请求内容过大。");
    error.statusCode = 413;
    error.code = "PAYLOAD_TOO_LARGE";
    throw error;
  }

  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let settled = false;

    request.on("data", (chunk) => {
      if (settled) {
        return;
      }
      size += chunk.length;
      if (size > limit) {
        settled = true;
        const error = new Error("请求内容过大。");
        error.statusCode = 413;
        error.code = "PAYLOAD_TOO_LARGE";
        reject(error);
        request.destroy();
        return;
      }
      chunks.push(chunk);
    });

    request.on("end", () => {
      if (settled) {
        return;
      }
      settled = true;
      try {
        const text = Buffer.concat(chunks).toString("utf8");
        resolve(text ? JSON.parse(text) : {});
      } catch {
        const error = new Error("JSON 请求格式不正确。");
        error.statusCode = 400;
        error.code = "INVALID_JSON";
        reject(error);
      }
    });

    request.on("error", (error) => {
      if (settled) {
        return;
      }
      settled = true;
      reject(error);
    });
  });
}

async function readBinaryBody(request, maxBytes) {
  const contentLength = Number(request.headers["content-length"] || 0);
  if (contentLength > maxBytes) {
    request.resume();
    const error = new Error("截图文件不能超过 8 MB。");
    error.statusCode = 413;
    error.code = "IMAGE_TOO_LARGE";
    throw error;
  }

  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let settled = false;

    request.on("data", (chunk) => {
      if (settled) {
        return;
      }
      size += chunk.length;
      if (size > maxBytes) {
        settled = true;
        const error = new Error("截图文件不能超过 8 MB。");
        error.statusCode = 413;
        error.code = "IMAGE_TOO_LARGE";
        reject(error);
        return;
      }
      chunks.push(chunk);
    });

    request.on("end", () => {
      if (settled) {
        return;
      }
      settled = true;
      resolve(Buffer.concat(chunks));
    });

    request.on("error", (error) => {
      if (settled) {
        return;
      }
      settled = true;
      reject(error);
    });
  });
}

async function serveStatic(pathname, response) {
  const entry = STATIC_FILES.get(pathname);
  if (!entry) {
    return false;
  }

  const filePath = path.resolve(PUBLIC_DIR, entry.file);
  if (!filePath.startsWith(`${PUBLIC_DIR}${path.sep}`)) {
    return false;
  }

  try {
    const stat = await fs.stat(filePath);
    const tag = 'W/"' + stat.size + '-' + stat.mtimeMs + '"';
    const headers = {
      ...securityHeaders(entry.type),
      "cache-control": "no-cache",
      etag: tag,
      vary: 'Accept-Encoding',
      ...(pathname === "/sw.js"
        ? { "service-worker-allowed": "/" }
        : {}),
    };
    const request = response.req;
    if (request.headers['if-none-match'] === tag) {
      response.writeHead(304, headers);
      response.end();
      return true;
    }
    if (entry.tag !== tag) {
      entry.tag = tag;
      entry.raw = fs.readFile(filePath);
      entry.compressed = null;
    }
    const encode = stat.size > 1024 && !entry.type.startsWith('image/png') && acceptsGzip(request);
    if (encode) headers['content-encoding'] = 'gzip';
    const content = await (encode ? (entry.compressed ??= entry.raw.then(data => compress(data))) : entry.raw);
    response.writeHead(200, {...headers, 'content-length':content.length});
    response.end(content);
    return true;
  } catch (error) {
    entry.tag = null;
    if (error?.code === "ENOENT") {
      return false;
    }
    throw error;
  }
}

function subscriptionRoute(pathname) {
  const match = pathname.match(
    /^\/api\/subscriptions\/([^/]+)(?:\/(seasons|check|watched|status|reminder|tracking))?$/,
  );
  if (!match) {
    return null;
  }
  return {
    id: decodeURIComponent(match[1]),
    action: match[2] || null,
  };
}

function accountLoginRoute(pathname) {
  const match = pathname.match(
    /^\/api\/account\/login\/([^/]+)(?:\/(qrcode))?$/,
  );
  if (!match) {
    return null;
  }
  return {
    id: decodeURIComponent(match[1]),
    action: match[2] || null,
  };
}

function accountSmsLoginRoute(pathname) {
  const match = pathname.match(
    /^\/api\/account\/sms-login\/([^/]+)(?:\/(send-code|verify))?$/,
  );
  if (!match) {
    return null;
  }
  return {
    id: decodeURIComponent(match[1]),
    action: match[2] || null,
  };
}

function smsLoginRequest(body) {
  const countryCode = String(body?.countryCode ?? "86")
    .trim()
    .replace(/^\+/, "");
  const mobile = String(body?.mobile ?? "").trim();
  if (!countryCode || !mobile) {
    const error = new Error("请填写手机号和区号。");
    error.statusCode = 400;
    error.code = "ACCOUNT_SMS_MOBILE_REQUIRED";
    throw error;
  }
  return { countryCode, mobile };
}

function smsVerificationCode(body) {
  const code = String(body?.code ?? "").trim();
  if (!code) {
    const error = new Error("请填写短信验证码。");
    error.statusCode = 400;
    error.code = "ACCOUNT_SMS_CODE_REQUIRED";
    throw error;
  }
  return code;
}

function accountImportSeriesIds(value) {
  if (!Array.isArray(value) || value.length === 0) {
    const error = new Error("请至少选择一部要导入的短剧。");
    error.statusCode = 400;
    error.code = "ACCOUNT_IMPORT_EMPTY";
    throw error;
  }
  if (value.length > MAX_ACCOUNT_IMPORT_SERIES) {
    const error = new Error(
      `一次最多导入 ${MAX_ACCOUNT_IMPORT_SERIES} 部短剧。`,
    );
    error.statusCode = 400;
    error.code = "ACCOUNT_IMPORT_LIMIT";
    throw error;
  }
  const seriesIds = [];
  for (const item of value) {
    const seriesId = String(item ?? "").trim();
    if (!/^\d{1,30}$/.test(seriesId) || seriesId === "0") {
      const error = new Error("账号导入的剧集 ID 格式不正确。");
      error.statusCode = 400;
      error.code = "ACCOUNT_IMPORT_INVALID_ID";
      throw error;
    }
    if (!seriesIds.includes(seriesId)) {
      seriesIds.push(seriesId);
    }
  }
  return seriesIds;
}

function importResultMessage(result) {
  const parts = [`已导入 ${result.importedCount} 部`];
  if (result.skippedCount) {
    parts.push(`跳过 ${result.skippedCount} 部重复项`);
  }
  if (result.failedCount) {
    parts.push(`${result.failedCount} 部失败`);
  }
  if (result.checkErrors) {
    parts.push(`${result.checkErrors} 个系列暂未完成最新季检查`);
  }
  return `${parts.join("，")}。`;
}

function accountSyncTrigger(value, fallback = "manual") {
  if (value === undefined) {
    return fallback;
  }
  if (!["login", "manual", "cron"].includes(value)) {
    const error = new Error(
      "账号同步触发类型必须是 login、manual 或 cron。",
    );
    error.statusCode = 400;
    error.code = "INVALID_ACCOUNT_SYNC_TRIGGER";
    throw error;
  }
  return value;
}

async function recordSystemLog(systemLog, entry) {
  if (!systemLog) {
    return;
  }
  try {
    await systemLog.append(entry);
  } catch (error) {
    console.error(
      `系统操作日志写入失败：${error?.message || "未知错误"}`,
    );
  }
}

async function recordImportOutcomes(systemLog, result, source) {
  const sourceLabel = source === "account" ? "红果账号" : "截图";
  for (const outcome of result?.outcomes || []) {
    const title = outcome.title || "未命名短剧";
    const level =
      outcome.status === "failed"
        ? "error"
        : outcome.status === "skipped"
          ? "warning"
          : "success";
    const actionLabel = {
      imported: "导入",
      skipped: "跳过",
      failed: "导入失败",
    }[outcome.status] || "处理";
    await recordSystemLog(systemLog, {
      category: "subscription",
      action: `subscription.import.${outcome.status || "unknown"}`,
      level,
      message: `从${sourceLabel}${actionLabel}《${title}》：${outcome.message || importResultMessage(result)}`,
      metadata: {
        subscriptionId: outcome.subscriptionId || null,
        seriesId: outcome.seriesId || null,
      },
    });
  }
}

function accountDisplayName(profile) {
  return String(profile?.name || "").trim();
}

function loggedSettingsFields(body) {
  const labels = {
    notifications: "通知渠道",
    notificationTemplates: "通知模板",
    checkCron: "自动检查计划",
    intervalMinutes: "检查间隔",
    staleCompletionDays: "自动停更期限",
    episodeNotificationWindowMinutes: "更新提醒汇总窗口",
    discoveryReminderDurationMinutes: "持续提醒时长",
    discoveryReminderCron: "持续提醒频率",
    accountSyncCron: "账号同步计划",
  };
  return Object.keys(body || {})
    .map((key) => labels[key] || key)
    .filter(Boolean);
}

function applyTrackedSubscriptions(items, trackedSubscriptions) {
  return (Array.isArray(items) ? items : []).map((item) => {
    const seriesId = String(item?.seriesId || "");
    const tracked = trackedSubscriptions.has(seriesId);
    return {
      ...item,
      tracked,
      subscriptionId: tracked
        ? trackedSubscriptions.get(seriesId) || null
        : null,
    };
  });
}

export function createRequestHandler(
  service,
  screenshotImport,
  eventLog,
  systemLog,
  accountService,
  accountSyncService,
  rankingService,
  catalogService,
  appDiscoveryService,
  imageCache,
  accessAuth,
  updateChecker,
) {
  let batchCheckJob = null;
  let batchCheckSequence = 0;
  let operationSequence = 0;
  let screenshotImportJob = null;
  let accountImportJob = null;
  let accountSyncJob = null;
  const tools = workspace(service,imageCache,()=>[['检查更新',batchCheckJob],['截图导入',screenshotImportJob],['账号导入',accountImportJob],['账号同步',accountSyncJob]],accountSyncService);
  const tracked = () => service.store.tracked();
  const instance = Date.now().toString(36);
  let previousState;

  function operationJobSnapshot(job) {
    if (!job) {
      return null;
    }
    return {
      id: job.id,
      status: job.status,
      startedAt: job.startedAt,
      completedAt: job.completedAt,
      progress: job.progress,
      result: job.result,
      message: job.message,
    };
  }

  function startOperationJob(prefix, message, progress = null) {
    return {
      id: `${prefix}_${Date.now()}_${++operationSequence}`,
      status: "running",
      startedAt: new Date().toISOString(),
      completedAt: null,
      progress,
      result: null,
      message,
    };
  }

  function updateOperationProgress(job, progress) {
    if (!job || job.status !== "running" || !progress) {
      return;
    }
    job.progress = progress;
  }

  function completeOperationProgress(job, label) {
    if (!job) {
      return;
    }
    const progress = job.progress || {};
    const overall = progress.overall || {};
    const total = Number(overall.total);
    const current = Number(overall.current);
    const finalTotal = Number.isFinite(total)
      ? Math.max(0, total)
      : Number.isFinite(current)
        ? Math.max(0, current)
        : 1;
    job.progress = {
      ...progress,
      overall: {
        ...overall,
        label:
          overall.label && overall.label !== "进行中"
            ? overall.label
            : "总进度",
        current: finalTotal,
        total: finalTotal,
      },
      stage: {
        ...progress.stage,
        label,
        current: 1,
        total: 1,
      },
    };
  }

  function stopOperationProgress(job, label) {
    if (!job) {
      return;
    }
    const progress = job.progress || {};
    job.progress = {
      ...progress,
      stage: {
        ...progress.stage,
        label,
        current: 1,
        total: 1,
      },
    };
  }

  function completeOperationJob(
    job,
    { result = null, message = "任务已完成。" } = {},
  ) {
    job.status = "success";
    job.completedAt = new Date().toISOString();
    job.result = result;
    job.message = message;
  }

  function failOperationJob(job, error, fallbackMessage) {
    job.status = "error";
    job.completedAt = new Date().toISOString();
    job.message =
      error?.statusCode && error.statusCode < 500
        ? error.message
        : fallbackMessage;
  }

  function operationBusyError(message) {
    const error = new Error(message);
    error.code = "OPERATION_BUSY";
    error.statusCode = 429;
    return error;
  }

  function batchCheckMessage(result) {
    const skippedCompleted = result.skippedCompleted || 0;
    const skippedInactive = result.skippedInactive || 0;
    const skippedPaused = result.skippedPaused || 0;
    const checkedSubscriptions =
      result.checkedSubscriptions ??
      Math.max(
        0,
        result.subscriptions -
          skippedCompleted -
          skippedInactive -
          skippedPaused,
      );
    if (result.subscriptions === 0) {
      return "当前还没有追更条目。";
    }
    if (
      checkedSubscriptions === 0 &&
      (skippedCompleted > 0 || skippedInactive > 0 || skippedPaused > 0)
    ) {
      return `没有需要检查的系列：${[
        skippedCompleted ? `${skippedCompleted} 个已完结` : "",
        skippedInactive ? `${skippedInactive} 个今天已核验停更` : "",
        skippedPaused ? `${skippedPaused} 个已暂停` : "",
      ]
        .filter(Boolean)
        .join("、")}已跳过。`;
    }
    return `检查完成：${result.seasonsChecked} 个季，${result.updatedSeasons} 个有新更新。${
      skippedCompleted > 0
        ? ` 已跳过 ${skippedCompleted} 个已完结系列。`
        : ""
    }${
      skippedInactive > 0
        ? ` 已跳过 ${skippedInactive} 个今天已完成停更核验的系列。`
        : ""
    }${
      skippedPaused > 0
        ? ` 已跳过 ${skippedPaused} 个暂停追更系列。`
        : ""
    }`;
  }

  function batchCheckSnapshot(job) {
    if (!job) {
      return null;
    }
    return {
      id: job.id,
      status: job.status,
      startedAt: job.startedAt,
      completedAt: job.completedAt,
      progress: job.progress,
      result: job.result,
      message: job.message,
    };
  }

  async function startBatchCheckJob() {
    let subscriptions = [];
    try {
      const snapshot = await service.store.read();
      subscriptions = Array.isArray(snapshot.subscriptions)
        ? snapshot.subscriptions
        : [];
    } catch {
      // The check itself will report the authoritative count once it starts.
    }
    const totalProgressUnits = subscriptions.length + 4;
    const job = {
      id: `check_${Date.now()}_${++batchCheckSequence}`,
      status: "running",
      startedAt: new Date().toISOString(),
      completedAt: null,
      progress: {
        overall: {
          label: "检查进度",
          current: 1,
          total: totalProgressUnits,
        },
        stage: {
          label: "等待后台开始检查",
          current: 0,
          total: 4,
        },
        detail: `已读取 ${subscriptions.length} 部系列，检查任务已开始。`,
      },
      result: null,
      message: "检查正在后台进行。",
    };
    batchCheckJob = job;
    void service
      .checkAll({
        notify: true,
        discover: true,
        forceDiscovery: true,
      }, (progress) => {
        updateOperationProgress(job, progress);
      })
      .then((result) => {
        job.status = "success";
        job.completedAt = new Date().toISOString();
        job.result = result;
        job.message = batchCheckMessage(result);
        completeOperationProgress(job, "检查结果已保存");
      })
      .catch(async (error) => {
        job.status = "error";
        job.completedAt = new Date().toISOString();
        job.message =
          error?.statusCode && error.statusCode < 500
            ? error.message
            : "检查失败，请稍后重试。";
        stopOperationProgress(job, "检查已停止");
        await recordSystemLog(systemLog, {
          category: "check",
          action: "check.failed",
          level: "error",
          message: `手动检查全部追更失败：${
            error?.message || "未知错误"
          }`,
        });
      });
    return job;
  }

  function startSubscriptionDiscovery(result) {
    void service
      .checkSubscription(result.subscriptionId, {
        notify: false,
        discover: true,
        forceDiscovery: true,
        markUnread: false,
        trigger: "add",
      })
      .catch(async (error) => {
        await recordSystemLog(systemLog, {
          category: "subscription",
          action: "subscription.discovery.failed",
          level: "warning",
          message: `《${result.title || "未命名短剧"}》后台补全系列季列表失败：${
            error?.message || "未知错误"
          }。稍后自动检查会继续重试。`,
          metadata: {
            subscriptionId: result.subscriptionId,
            seriesId: result.seasonId,
          },
        });
      });
  }

  return async (request, response) => {
    try {
      const url = new URL(request.url || "/", "http://localhost");
      const pathname = url.pathname;
      // Public scripts and styles need no database work. HTML still goes through authorization.
      const asset = STATIC_FILES.get(pathname);
      if (request.method === 'GET' && asset && !asset.type.startsWith('text/html') && await serveStatic(pathname, response)) return;
      if (request.method==='GET' && pathname.startsWith('/calendar-feed/')) {
        const key=(await service.store.read()).settings.automation.feed;
        if(!key || pathname!=='/calendar-feed/'+key+'.ics') {sendJson(response,404,{ok:false});return}
        const feed=calendarFeed((await service.getDashboard()).subscriptions);
        response.writeHead(200,{'content-type':'text/calendar; charset=utf-8','cache-control':'private, no-store'});
        response.end(feed);
        return;
      }
      const access = await accessAuth.authorization(request);

      if (
        request.method === "GET" &&
        pathname === "/api/access/status"
      ) {
        sendJson(response, 200, {
          ok: true,
          ...(await accessAuth.status(request)),
        });
        return;
      }

      if (
        request.method === "POST" &&
        pathname === "/api/access/login"
      ) {
        try {
          const body = (await readJsonBody(request)) || {};
          const result = await accessAuth.login({
            request,
            account: body.account ?? body.username,
            password: body.password,
          });
          await recordSystemLog(systemLog, {
            category: "security",
            action: "access.login.succeeded",
            level: "success",
            message: `应用登录账号 ${result.account} 登录成功。`,
          });
          sendJson(
            response,
            200,
            {
              ok: true,
              account: result.account,
              username: result.username,
            },
            { "set-cookie": result.cookie },
          );
        } catch (error) {
          await recordSystemLog(systemLog, {
            category: "security",
            action: "access.login.failed",
            level: error?.statusCode === 429 ? "warning" : "error",
            message:
              error?.statusCode === 429
                ? "应用登录触发频率限制。"
                : "应用登录失败：账号或密码不正确。",
            metadata: {
              code: error?.code || "ACCESS_LOGIN_FAILED",
            },
          });
          throw error;
        }
        return;
      }

      if (
        request.method === "POST" &&
        pathname === "/api/access/logout"
      ) {
        const cookie = await accessAuth.logout(request);
        if (access.authenticated) {
          await recordSystemLog(systemLog, {
            category: "security",
            action: "access.logout",
            level: "info",
            message: "已退出应用账号登录。",
          });
        }
        sendJson(
          response,
          200,
          { ok: true },
          { "set-cookie": cookie },
        );
        return;
      }

      if (
        request.method === "GET" &&
        (pathname === "/login" || pathname === "/login.html") &&
        access.configured &&
        access.authenticated
      ) {
        sendRedirect(
          response,
          safeNextPath(url.searchParams.get("next"), "/"),
        );
        return;
      }

      const protectedApi =
        pathname.startsWith("/api/") &&
        !PUBLIC_API_PATHS.has(pathname);
      const protectedPage = PROTECTED_PAGE_PATHS.has(pathname);
      if (
        access.configured &&
        !access.authenticated &&
        (protectedApi || protectedPage)
      ) {
        if (protectedApi) {
          const error = new Error("请先登录短剧助手。");
          error.statusCode = 401;
          error.code = "ACCESS_AUTH_REQUIRED";
          throw error;
        }
        const nextPath = safeNextPath(request.url || "/", "/");
        sendRedirect(
          response,
          `/login?next=${encodeURIComponent(nextPath)}`,
        );
        return;
      }

      if (
        request.method === "PATCH" &&
        pathname === "/api/access/credentials"
      ) {
        const body = (await readJsonBody(request)) || {};
        const result = await accessAuth.updateCredentials({
          request,
          account: body.account ?? body.username,
          username: body.username ?? body.account,
          currentPassword: body.currentPassword,
          newPassword: body.newPassword,
        });
        const changes = [];
        if (result.accountChanged) {
          changes.push(`登录账号已更新为 ${result.account}`);
        }
        if (result.usernameChanged) {
          changes.push(`名称已更新为 ${result.username}`);
        }
        if (result.passwordChanged) {
          changes.push("登录密码已修改");
        }
        await recordSystemLog(systemLog, {
          category: "security",
          action: "access.credentials.updated",
          level: "success",
          message: changes.length
            ? `应用安全设置已更新：${changes.join("，")}。`
            : "应用安全设置已保存。",
        });
        sendJson(
          response,
          200,
          {
            ok: true,
            credentials: result.credentials,
            accountChanged: result.accountChanged,
            usernameChanged: result.usernameChanged,
            passwordChanged: result.passwordChanged,
          },
          result.cookie ? { "set-cookie": result.cookie } : {},
        );
        return;
      }

      if (
        request.method === "GET" &&
        pathname === "/api/system/update"
      ) {
        sendJson(response, 200, {
          ok: true,
          ...updateChecker.info(),
        });
        return;
      }

      if (
        request.method === "POST" &&
        pathname === "/api/system/update"
      ) {
        try {
          const result = await updateChecker.check();
          await recordSystemLog(systemLog, {
            category: "system",
            action: "system.update.checked",
            level: "success",
            message: result.message,
            metadata: {
              currentVersion: result.currentVersion,
              latestVersion: result.latestVersion,
              available: result.available,
            },
          });
          sendJson(response, 200, {
            ok: true,
            ...result,
          });
        } catch (error) {
          await recordSystemLog(systemLog, {
            category: "system",
            action: "system.update.check_failed",
            level: "error",
            message: `检查更新失败：${error?.message || "未知错误"}`,
          });
          throw error;
        }
        return;
      }

      if(pathname==='/api/workspace' && ['GET','POST'].includes(request.method)){
        sendJson(response,200,request.method==='GET'?await tools.status():await tools.command(await readJsonBody(request,16*1024*1024)));
        return;
      }
      if (request.method === "GET" && pathname === "/api/logs") {
        const offset = Math.max(
          0,
          Number.parseInt(url.searchParams.get("offset") || "0", 10) ||
            0,
        );
        const requestedLimit =
          Number.parseInt(url.searchParams.get("limit") || "200", 10) ||
          200;
        const limit = Math.min(500, Math.max(1, requestedLimit));
        const from = Date.parse(url.searchParams.get('from')+'T00:00:00+08:00');
        const until = Date.parse(url.searchParams.get('until')+'T00:00:00+08:00');
        const page = await eventLog.readPage({ offset, limit, from, until });
        sendJson(response, 200, {
          ok: true,
          ...page,
          offset,
          limit,
          hasMore: offset + page.events.length < page.total,
          nextOffset:
            offset + page.events.length < page.total
              ? offset + page.events.length
              : null,
          storage: {
            policy: "daily-size",
            maxFileBytes: page.maxFileBytes,
            retentionDays: page.retentionDays,
            timeZone: page.timeZone,
          },
        });
        return;
      }

      if (request.method === "GET" && pathname === "/api/logs/file") {
        const file = await eventLog.readAllFiles();
        if (!file) {
          sendLogFile(response, 404, {
            fileName: "hongguo-events-all.jsonl",
            content: "暂无日志记录。\n",
          });
          return;
        }
        sendLogFile(response, 200, file);
        return;
      }

      if (
        request.method === "GET" &&
        pathname === "/api/system-logs"
      ) {
        const offset = Math.max(
          0,
          Number.parseInt(url.searchParams.get("offset") || "0", 10) ||
            0,
        );
        const requestedLimit =
          Number.parseInt(url.searchParams.get("limit") || "200", 10) ||
          200;
        const limit = Math.min(500, Math.max(1, requestedLimit));
        const page = await systemLog.readPage({ offset, limit });
        sendJson(response, 200, {
          ok: true,
          ...page,
          offset,
          limit,
          hasMore: offset + page.entries.length < page.total,
          nextOffset:
            offset + page.entries.length < page.total
              ? offset + page.entries.length
              : null,
          storage: {
            policy: "daily-size",
            maxFileBytes: page.maxFileBytes,
            retentionDays: page.retentionDays,
            timeZone: page.timeZone,
          },
        });
        return;
      }

      if (
        request.method === "GET" &&
        pathname === "/api/system-logs/file"
      ) {
        const file = await systemLog.readAllFiles();
        if (!file) {
          sendLogFile(response, 404, {
            fileName: "hongguo-system-actions-all.jsonl",
            content: "暂无系统操作日志。\n",
          });
          return;
        }
        sendLogFile(response, 200, file);
        return;
      }

      if (request.method === "GET" && pathname === "/api/covers") {
        const image = await imageCache.get({
          url: url.searchParams.get("url") || "",
          seriesId: url.searchParams.get("seriesId") || "",
          refresh: url.searchParams.get("refresh") === "1",
          ...(url.searchParams.get('thumb') === '1' ? {thumb:true} : {}),
        });
        sendCoverImage(response, request, image);
        return;
      }

      if (request.method === "GET" && pathname === "/api/state") {
        const since = url.searchParams.get('since');
        const now = Date.now();
        const expired = service.store.state.discoveryReminders.filter(r => Date.parse(r.expiresAt) <= now).length;
        const version = [instance, service.store.revision(), service.checking,
          service.nextCheckAt, expired, Math.floor((now+28800000)/86400000)].join('.');
        if (since && since === version && previousState?.version === version) {
          sendJson(response, 200, { unchanged: true });
          return;
        }
        const dashboard = await service.getDashboard();
        for (const subscription of dashboard.subscriptions) {
          imageCache.rememberSources?.(subscription.seasons);
          imageCache.rememberSources?.(subscription.discovery?.unpublishedSeasons);
        }
        const snapshot = { ...dashboard, version };
        if (since && since === previousState?.version) {
          const old = new Map(previousState.subscriptions.map(item => [item.id, JSON.stringify(item)]));
          sendJson(response, 200, { ...snapshot, order: dashboard.subscriptions.map(item => item.id),
            subscriptions: dashboard.subscriptions.filter(item => JSON.stringify(item) !== old.get(item.id)) });
        } else sendJson(response, 200, snapshot);
        previousState = snapshot;
        return;
      }

      if (request.method === "GET" && pathname === "/api/catalog") {
        const trackedSubscriptions = await tracked();
        const catalog = await catalogService.getCatalog({
          contentType: url.searchParams.get("contentType") || "human",
          cursor: url.searchParams.get("cursor"),
          scanPages: url.searchParams.get("scanPages"),
          query: url.searchParams.get("q") || "",
          topic: url.searchParams.get("topic") || "",
          status: url.searchParams.get("status") || "all",
          tracked: url.searchParams.get("tracked") || "all",
          episodes: url.searchParams.get("episodes") || "all",
          tags: url.searchParams.get("tags") || "",
          sort: url.searchParams.get("sort") || "official",
          force: url.searchParams.get("refresh") === "1",
          trackedSeriesIds: new Set(trackedSubscriptions.keys()),
        });
        imageCache.rememberSources?.(catalog.items);
        sendJson(response, 200, {
          ...catalog,
          items: applyTrackedSubscriptions(
            catalog.items,
            trackedSubscriptions,
          ),
        });
        return;
      }

      if (
        request.method === "POST" &&
        pathname === "/api/catalog/discovery"
      ) {
        const body = (await readJsonBody(request)) || {};
        const [trackedSubscriptions, discovery] = await Promise.all([
          tracked(),
          appDiscoveryService.getDiscovery({
            selection: body.selection || {},
            cursor: body.cursor ?? null,
            ...(body.refresh === true ? { force: true } : {}),
          }),
        ]);
        imageCache.rememberSources?.(discovery.items);
        sendJson(response, 200, {
          ...discovery,
          items: applyTrackedSubscriptions(
            discovery.items,
            trackedSubscriptions,
          ),
        });
        return;
      }

      if (request.method === "GET" && pathname === "/api/rankings") {
        const rankings = await rankingService.getRankings({
          category: url.searchParams.get("category") || "all",
          type: url.searchParams.get("type") || "hot",
          force: url.searchParams.get("refresh") === "1",
        });
        imageCache.rememberSources?.(rankings.items);
        sendJson(response, 200, {
          ...rankings,
          items: applyTrackedSubscriptions(
            rankings.items,
            await tracked(),
          ),
        });
        return;
      }

      if (
        request.method === "GET" &&
        pathname === "/api/check/status"
      ) {
        sendJson(response, 200, {
          ok: true,
          job: batchCheckSnapshot(batchCheckJob),
        });
        return;
      }

      if (
        request.method === "GET" &&
        pathname === "/api/screenshot-import/import/status"
      ) {
        sendJson(response, 200, {
          ok: true,
          job: operationJobSnapshot(screenshotImportJob),
        });
        return;
      }

      if (
        request.method === "GET" &&
        pathname === "/api/account/import/status"
      ) {
        sendJson(response, 200, {
          ok: true,
          job: operationJobSnapshot(accountImportJob),
        });
        return;
      }

      if (
        request.method === "GET" &&
        pathname === "/api/account/sync/status"
      ) {
        sendJson(response, 200, {
          ok: true,
          job: operationJobSnapshot(accountSyncJob),
        });
        return;
      }

      if (
        request.method === "GET" &&
        pathname === "/api/account/status"
      ) {
        sendJson(response, 200, {
          ok: true,
          account: accountService.status(),
          sync: await accountSyncService.status(),
        });
        return;
      }

      if (
        request.method === "POST" &&
        pathname === "/api/account/login"
      ) {
        const login = await accountService.createLogin();
        await recordSystemLog(systemLog, {
          category: "account",
          action: "account.login.qr-created",
          message: "已生成红果账号扫码登录二维码。",
        });
        sendJson(response, 201, {
          ok: true,
          login,
        });
        return;
      }

      if (
        request.method === "POST" &&
        pathname === "/api/account/sms-login"
      ) {
        const body = await readJsonBody(request);
        const login = await accountService.createSmsLogin(
          smsLoginRequest(body),
        );
        await recordSystemLog(systemLog, {
          category: "account",
          action: "account.login.sms-started",
          message: "已创建红果账号短信登录会话。",
        });
        sendJson(response, 201, {
          ok: true,
          login,
        });
        return;
      }

      if (
        request.method === "POST" &&
        pathname === "/api/account/logout"
      ) {
        const account = await accountService.logout();
        await recordSystemLog(systemLog, {
          category: "account",
          action: "account.logout",
          message: "已退出红果账号，后续将停止账号同步。",
        });
        sendJson(response, 200, {
          ok: true,
          account,
          message: "已退出红果账号。",
        });
        return;
      }

      if (
        request.method === "POST" &&
        pathname === "/api/account/refresh"
      ) {
        const account = await accountService.refresh();
        await recordSystemLog(systemLog, {
          category: "account",
          action: "account.snapshot.refreshed",
          message: `已刷新红果账号收藏和预约${
            accountDisplayName(account.profile)
              ? `（${accountDisplayName(account.profile)}）`
              : ""
          }。`,
        });
        sendJson(response, 200, {
          ok: true,
          account,
          message: "账号收藏和预约已刷新。",
        });
        return;
      }

      if (
        request.method === "POST" &&
        pathname === "/api/account/sync"
      ) {
        if (accountSyncJob?.status === "running") {
          throw operationBusyError("账号同步正在进行，请稍候。");
        }
        const body = await readJsonBody(request);
        const job = startOperationJob(
          "account_sync",
          "账号同步正在后台进行。",
          {
            overall: {
              label: "账号同步进度",
              current: 0,
              total: 6,
            },
            stage: {
              label: "正在准备账号同步",
              current: null,
              total: null,
            },
          },
        );
        accountSyncJob = job;
        try {
          const result = await accountSyncService.sync(
            {
              trigger: accountSyncTrigger(body.trigger),
            },
            (progress) => {
              updateOperationProgress(job, progress);
            },
          );
          completeOperationJob(job, {
            result,
            message: result.message,
          });
          sendJson(response, 200, {
            ok: true,
            result,
            account: accountService.status(),
            sync: await accountSyncService.status(),
            message: result.message,
          });
        } catch (error) {
          failOperationJob(job, error, "账号同步失败，请稍后重试。");
          throw error;
        }
        return;
      }

      if (
        request.method === "POST" &&
        pathname === "/api/account/import"
      ) {
        if (accountImportJob?.status === "running") {
          throw operationBusyError("账号导入正在进行，请稍候。");
        }
        const body = await readJsonBody(request);
        const seriesIds = accountImportSeriesIds(body.seriesIds);
        const job = startOperationJob(
          "account_import",
          "账号导入正在后台进行。",
          {
            overall: {
              label: "导入任务进度",
              current: 0,
              total: 4,
            },
            stage: {
              label: "正在准备账号导入",
              current: null,
              total: null,
            },
          },
        );
        accountImportJob = job;
        try {
          const result = await screenshotImport.importSeriesIds(
            seriesIds,
            service,
            (progress) => {
              updateOperationProgress(job, progress);
            },
          );
          await recordImportOutcomes(systemLog, result, "account");
          const message = importResultMessage(result);
          completeOperationJob(job, {
            result,
            message,
          });
          sendJson(response, 200, {
            ok: true,
            result,
            message,
          });
        } catch (error) {
          failOperationJob(job, error, "账号导入失败，请稍后重试。");
          throw error;
        }
        return;
      }

      const accountLogin = accountLoginRoute(pathname);
      if (accountLogin) {
        if (request.method === "GET" && accountLogin.action === null) {
          const login = await accountService.pollLogin(accountLogin.id);
          if (login.status === "succeeded") {
            await recordSystemLog(systemLog, {
              category: "account",
              action: "account.login.qr-succeeded",
              level: "success",
              message: `红果账号扫码登录成功${
                accountDisplayName(login.profile)
                  ? `：${accountDisplayName(login.profile)}`
                  : ""
              }。`,
            });
          } else if (login.status === "expired") {
            await recordSystemLog(systemLog, {
              category: "account",
              action: "account.login.qr-expired",
              level: "warning",
              message: "红果账号扫码登录二维码已失效。",
            });
          } else if (login.status === "failed") {
            await recordSystemLog(systemLog, {
              category: "account",
              action: "account.login.qr-failed",
              level: "error",
              message: `红果账号扫码登录失败：${
                login.error || "登录未完成"
              }`,
            });
          }
          sendJson(response, 200, {
            ok: true,
            login,
          });
          return;
        }
        if (
          request.method === "GET" &&
          accountLogin.action === "qrcode"
        ) {
          const qrCode = accountService.getLoginQr(accountLogin.id);
          sendPng(response, 200, qrCode);
          return;
        }
        if (
          request.method === "DELETE" &&
          accountLogin.action === null
        ) {
          const result = await accountService.cancelLogin(accountLogin.id);
          await recordSystemLog(systemLog, {
            category: "account",
            action: "account.login.qr-cancelled",
            message: "已取消红果账号扫码登录。",
          });
          sendJson(response, 200, {
            ok: true,
            result,
          });
          return;
        }
      }

      const accountSmsLogin = accountSmsLoginRoute(pathname);
      if (accountSmsLogin) {
        if (request.method === "GET" && accountSmsLogin.action === null) {
          const login = await accountService.pollSmsLogin(accountSmsLogin.id);
          if (login.status === "succeeded") {
            await recordSystemLog(systemLog, {
              category: "account",
              action: "account.login.sms-succeeded",
              level: "success",
              message: `红果账号短信登录成功${
                accountDisplayName(login.profile)
                  ? `：${accountDisplayName(login.profile)}`
                  : ""
              }。`,
            });
          } else if (
            login.status === "expired" ||
            login.status === "failed"
          ) {
            await recordSystemLog(systemLog, {
              category: "account",
              action: "account.login.sms-failed",
              level: login.status === "failed" ? "error" : "warning",
              message:
                login.status === "expired"
                  ? "红果账号短信登录会话已过期。"
                  : `红果账号短信登录失败：${
                      login.error || "登录未完成"
                    }`,
            });
          }
          sendJson(response, 200, {
            ok: true,
            login,
          });
          return;
        }
        if (
          request.method === "POST" &&
          accountSmsLogin.action === "send-code"
        ) {
          await readJsonBody(request);
          const login = await accountService.sendSmsCode(accountSmsLogin.id);
          await recordSystemLog(systemLog, {
            category: "account",
            action: "account.login.sms-code-sent",
            message: "已请求发送红果账号短信验证码。",
          });
          sendJson(response, 200, {
            ok: true,
            login,
          });
          return;
        }
        if (
          request.method === "POST" &&
          accountSmsLogin.action === "verify"
        ) {
          const body = await readJsonBody(request);
          const login = await accountService.verifySmsCode(
            accountSmsLogin.id,
            smsVerificationCode(body),
          );
          await recordSystemLog(systemLog, {
            category: "account",
            action: "account.login.sms-verified",
            message: "短信验证码已提交，正在确认红果账号登录。",
          });
          sendJson(response, 200, {
            ok: true,
            login,
          });
          return;
        }
        if (
          request.method === "DELETE" &&
          accountSmsLogin.action === null
        ) {
          const result = await accountService.cancelSmsLogin(
            accountSmsLogin.id,
          );
          await recordSystemLog(systemLog, {
            category: "account",
            action: "account.login.sms-cancelled",
            message: "已取消红果账号短信登录。",
          });
          sendJson(response, 200, {
            ok: true,
            result,
          });
          return;
        }
      }

      if (
        request.method === "GET" &&
        pathname === "/api/series/search"
      ) {
        const query = url.searchParams.get("query") || "";
        const results = await screenshotImport.search(query);
        sendJson(response, 200, {
          ok: true,
          results,
        });
        return;
      }

      if (
        request.method === "POST" &&
        pathname === "/api/screenshot-import/warmup"
      ) {
        const result = await screenshotImport.warmup();
        sendJson(response, 200, {
          ok: true,
          result,
        });
        return;
      }

      if (
        request.method === "POST" &&
        pathname === "/api/screenshot-import/analyze"
      ) {
        const image = await readBinaryBody(
          request,
          MAX_SCREENSHOT_BYTES,
        );
        const result = await screenshotImport.analyze(
          image,
          String(request.headers["content-type"] || ""),
        );
        await recordSystemLog(systemLog, {
          category: "screenshot",
          action: "screenshot.analyzed",
          level: result.items?.length ? "success" : "warning",
          message: `截图识别完成：找到 ${result.items?.length || 0} 部短剧候选。`,
          metadata: {
            itemCount: result.items?.length || 0,
            imageBytes: image.length,
          },
        });
        sendJson(response, 200, {
          ok: true,
          ...result,
        });
        return;
      }

      if (
        request.method === "POST" &&
        pathname === "/api/screenshot-import/import"
      ) {
        if (screenshotImportJob?.status === "running") {
          throw operationBusyError("截图导入正在进行，请稍候。");
        }
        const body = await readJsonBody(request);
        const job = startOperationJob(
          "screenshot_import",
          "截图导入正在后台进行。",
          {
            overall: {
              label: "导入任务进度",
              current: 0,
              total: 4,
            },
            stage: {
              label: "正在准备截图导入",
              current: null,
              total: null,
            },
          },
        );
        screenshotImportJob = job;
        try {
          const result = await screenshotImport.importSeriesIds(
            body.seriesIds,
            service,
            (progress) => {
              updateOperationProgress(job, progress);
            },
          );
          await recordImportOutcomes(systemLog, result, "screenshot");
          const message = importResultMessage(result);
          completeOperationJob(job, {
            result,
            message,
          });
          sendJson(response, 200, {
            ok: true,
            result,
            message,
          });
        } catch (error) {
          failOperationJob(job, error, "截图导入失败，请稍后重试。");
          throw error;
        }
        return;
      }

      if (request.method === "POST" && pathname === "/api/subscriptions") {
        const body = await readJsonBody(request);
        const input = body.input ?? body.shareText ?? "";
        const result = await service.addSubscription(input, {
          deferFirstSeasonResolution: true,
          requestPriority: 1,
        });
        await recordSystemLog(systemLog, {
          category: "subscription",
          action:
            result.action === "season_added"
              ? "subscription.season.added"
              : "subscription.created",
          level: "success",
          message:
            result.action === "season_added"
              ? `已把《${result.seasonTitle}》加入《${result.title}》系列。`
              : `已开始追更《${result.title}》，当前 ${result.episodeCount} 集。`,
          metadata: {
            subscriptionId: result.subscriptionId,
            seriesId: result.seasonId,
          },
        });
        const actualSeasonCopy =
          result.seasonTitle && result.seasonTitle !== result.title
            ? `，本次加入《${result.seasonTitle}》`
            : "";
        const baseMessage =
          result.action === "season_added"
            ? `已把《${result.seasonTitle}》加入《${result.title}》系列。`
            : `已开始追更《${result.title}》${actualSeasonCopy}，当前 ${result.episodeCount} 集。`;
        sendJson(response, 201, {
          ok: true,
          result: {
            ...result,
            discoveryPending: true,
            discoveryCompleted: false,
            discoveryError: null,
          },
          message: `${baseMessage} 正在后台补全同系列季列表。`,
        });
        startSubscriptionDiscovery(result);
        return;
      }

      if (request.method === "PATCH" && pathname === "/api/settings") {
        const body = await readJsonBody(request);
        const settings = await service.updateSettings(body);
        if (Object.hasOwn(body, "accountSyncCron")) {
          await accountSyncService.updateSettings({
            accountSyncCron: body.accountSyncCron,
          });
        }
        const changedFields = loggedSettingsFields(body);
        await recordSystemLog(systemLog, {
          category: "settings",
          action: "settings.updated",
          level: "success",
          message: changedFields.length
            ? `已保存设置：${changedFields.join("、")}。`
            : "已保存设置。",
          metadata: {
            fields: changedFields.join(","),
          },
        });
        sendJson(response, 200, {
          ok: true,
          settings,
          message: "设置已保存。",
        });
        return;
      }

      if (
        request.method === "POST" &&
        (pathname === "/api/notifications/test" ||
          pathname === "/api/bark/test")
      ) {
        await readJsonBody(request);
        const result = await service.sendTestNotification();
        await recordSystemLog(systemLog, {
          category: "notification",
          action: "notification.test",
          level: result.ok ? "success" : "warning",
          message: result.ok
            ? "测试通知发送成功。"
            : `测试通知未完全发送：${result.message}`,
        });
        sendJson(response, 200, {
          ok: result.ok,
          result,
          message: result.message,
        });
        return;
      }

      if (request.method === "POST" && pathname === "/api/check") {
        await readJsonBody(request);
        const running = batchCheckJob?.status === "running";
        const job = running ? batchCheckJob : await startBatchCheckJob();
        sendJson(response, 202, {
          ok: true,
          accepted: !running,
          job: batchCheckSnapshot(job),
          message: running
            ? "检查已在后台进行。"
            : "已开始后台检查，可以离开页面。",
        });
        return;
      }

      const subRoute = subscriptionRoute(pathname);
      if (subRoute) {
        if (
          request.method === "DELETE" &&
          subRoute.action === null
        ) {
          const result = await service.removeSubscription(subRoute.id);
          await accountSyncService.queueRemoteDeletion(
            result.subscription,
          );
          await recordSystemLog(systemLog, {
            category: "subscription",
            action: "subscription.removed",
            level: "warning",
            message: `已删除《${result.title}》追更，并安排从红果账号移除对应收藏和预约。`,
            metadata: {
              subscriptionId: result.id,
            },
          });
          sendJson(response, 200, {
            ok: true,
            result,
            message: `已删除《${result.title}》。`,
          });
          return;
        }

        if (
          request.method === "POST" &&
          subRoute.action === "seasons"
        ) {
          const body = await readJsonBody(request);
          const input = body.input ?? body.shareText ?? "";
          const result = await service.addSeason(subRoute.id, input);
          await recordSystemLog(systemLog, {
            category: "subscription",
            action: "subscription.season.added",
            level: "success",
            message: `已把《${result.seasonTitle}》加入《${result.title}》系列。`,
            metadata: {
              subscriptionId: result.subscriptionId,
              seriesId: result.seasonId,
            },
          });
          sendJson(response, 201, {
            ok: true,
            result,
            message: `已把《${result.seasonTitle}》加入《${result.title}》系列。`,
          });
          return;
        }

        if (request.method === "POST" && subRoute.action === "check") {
          await readJsonBody(request);
          const result = await service.checkSubscription(subRoute.id, {
            notify: true,
            discover: true,
            forceDiscovery: true,
            forceCompletedCheck: true,
            latestSeasonOnly: true,
            includeRecommendationCandidates: false,
          });
          const skippedMessage =
            result.skipped === "completed"
              ? "该系列已完结，已跳过检查。"
              : result.skipped === "inactive"
                ? "该系列今天已完成停更核验，已跳过本次自动检查。"
              : null;
          sendJson(response, 200, {
            ok: true,
            result,
            message:
              skippedMessage ||
              (result.autoInactive
                ? "检查完成：系列超过无更新期限，已转为停更；系统每天会自动核验一次。"
                : null) ||
              (result.reactivatedFromInactive
                ? "检查完成：发现新更新，系列已从停更恢复为未完结。"
                : null) ||
              (result.reactivatedFromCompleted
                ? "强制检查完成：发现新更新，系列已从已完结恢复为未完结。"
                : null) ||
              (result.errors > 0
                ? `检查完成，但有 ${result.errors} 个季失败。`
                : `检查完成：${result.updatedSeasons} 个剧集有新更新。`),
          });
          return;
        }

        if (
          request.method === "PATCH" &&
          subRoute.action === "status"
        ) {
          const body = await readJsonBody(request);
          if (
            !Object.hasOwn(body, "status") ||
            ![
              null,
              "auto",
              "updating",
              "completed",
              "unknown",
            ].includes(body.status)
          ) {
            const error = new Error(
              "系列状态必须是自动判断、更新中、已完结或状态未知。",
            );
            error.statusCode = 400;
            error.code = "INVALID_SERIES_STATUS";
            throw error;
          }
          const result = await service.updateSubscriptionStatus(
            subRoute.id,
            body.status,
          );
          await recordSystemLog(systemLog, {
            category: "subscription",
            action: "subscription.status.updated",
            message: `已调整《${result.title}》的系列状态。`,
            metadata: {
              subscriptionId: result.id,
              status: result.seriesStatusOverride || "auto",
            },
          });
          const message =
            result.seriesStatusOverride === "completed"
              ? `已将《${result.title}》标记为已完结，已停止检查。`
              : result.seriesStatusOverride === "updating"
                ? `已将《${result.title}》标记为更新中，将继续检查。`
                : result.seriesStatusOverride === "unknown"
                  ? `已将《${result.title}》标记为状态未知，将继续检查。`
                  : `已将《${result.title}》恢复为自动判断系列状态。`;
          sendJson(response, 200, {
            ok: true,
            result,
            message,
          });
          return;
        }

        if (
          request.method === "PATCH" &&
          subRoute.action === "tracking"
        ) {
          const body = await readJsonBody(request);
          const paused =
            typeof body?.paused === "boolean"
              ? body.paused
              : typeof body?.trackingPaused === "boolean"
                ? body.trackingPaused
                : null;
          if (paused === null) {
            const error = new Error("停止追更状态必须是布尔值。");
            error.statusCode = 400;
            error.code = "INVALID_TRACKING_STATE";
            throw error;
          }
          const result = await service.setSubscriptionTrackingState(
            subRoute.id,
            paused,
          );
          await recordSystemLog(systemLog, {
            category: "subscription",
            action: paused
              ? "subscription.tracking.paused"
              : "subscription.tracking.resumed",
            level: paused ? "warning" : "success",
            message: paused
              ? `已停止追更《${result.title}》。`
              : `已恢复追更《${result.title}》。`,
            metadata: {
              subscriptionId: result.id,
            },
          });
          sendJson(response, 200, {
            ok: true,
            result,
            message: paused
              ? `已停止追更《${result.title}》，自动检查将跳过该系列。`
              : `已恢复追更《${result.title}》。`,
          });
          return;
        }

        if (request.method === "POST" && subRoute.action === "watched") {
          const body = await readJsonBody(request);
          const watched = body?.watched !== false;
          const result = watched
            ? await service.markSubscriptionWatched(subRoute.id)
            : await service.markSubscriptionUnwatched(subRoute.id);
          await recordSystemLog(systemLog, {
            category: "subscription",
            action: watched
              ? "subscription.marked-watched"
              : "subscription.marked-unwatched",
            message: watched
              ? `已将《${result.title}》标记为已观看。`
              : `已将《${result.title}》恢复为有更新。`,
            metadata: {
              subscriptionId: result.id,
            },
          });
          sendJson(response, 200, {
            ok: true,
            result,
            message: watched
              ? `已将《${result.title}》标记为已观看。`
              : `已将《${result.title}》恢复为有更新。`,
          });
          return;
        }

        if (request.method === "POST" && subRoute.action === "reminder") {
          const body = await readJsonBody(request);
          const requestedMode =
            typeof body?.mode === "string"
              ? body.mode
              : typeof body?.enabled === "boolean"
                ? body.enabled
                  ? "enabled"
                  : "disabled"
                : null;
          if (
            requestedMode === null ||
            !["enabled", "muted", "disabled"].includes(requestedMode)
          ) {
            const error = new Error(
              "提醒状态必须为 enabled、muted 或 disabled。",
            );
            error.statusCode = 400;
            error.code = "INVALID_REMINDER_STATE";
            throw error;
          }
          const result = await service.setSubscriptionReminderState(
            subRoute.id,
            requestedMode,
          );
          await recordSystemLog(systemLog, {
            category: "subscription",
            action: "subscription.reminder.updated",
            message: `已把《${result.title}》的提醒状态调整为${
              {
                enabled: "开启",
                muted: "本次不再提醒",
                disabled: "长期关闭",
              }[requestedMode]
            }。`,
            metadata: {
              subscriptionId: result.id,
              mode: requestedMode,
            },
          });
          const message = {
            enabled: `已开启《${result.title}》的更新提醒。`,
            muted: `已关闭《${result.title}》本次更新的提醒，下次更新会自动恢复。`,
            disabled: `已长期关闭《${result.title}》的更新提醒，有更新状态会保留。`,
          }[requestedMode];
          sendJson(response, 200, {
            ok: true,
            result,
            message,
          });
          return;
        }
      }

      if (request.method === "GET" && (await serveStatic(pathname, response))) {
        return;
      }

      if (pathname.startsWith("/api/")) {
        const error = new Error("接口不存在。");
        error.statusCode = 404;
        error.code = "NOT_FOUND";
        throw error;
      }

      const error = new Error("页面不存在。");
      error.statusCode = 404;
      error.code = "NOT_FOUND";
      throw error;
    } catch (error) {
      if (!response.headersSent) {
        sendError(response, error);
      } else {
        response.destroy();
      }
    }
  };
}

export async function createApplication({
  stateFile,
  databaseFile,
  screenshotImport = null,
  accountService = null,
  accountSyncService = null,
  requestScheduler = null,
  rankingService = null,
  catalogService = null,
  appDiscoveryService = null,
  imageCache = null,
  accessAuth = null,
  updateChecker = null,
  telegramBot = null,
} = {}) {
  const legacyStateFile = path.resolve(
    stateFile ||
      process.env.HONGUO_STATE_FILE ||
      path.join(ROOT_DIR, "data", "state.json"),
  );
  const sqliteDatabaseFile = path.resolve(
    databaseFile ||
      process.env.HONGUO_DATABASE_FILE ||
      databaseFileForStateFile(legacyStateFile),
  );
  if (legacyStateFile === sqliteDatabaseFile) {
    throw new Error("旧版 state.json 与 SQLite 数据库不能使用同一路径。");
  }

  const store = new SqliteStateStore(sqliteDatabaseFile, {
    legacyStateFile,
  });
  await store.init();
  const systemLog = new SystemLogStore(
    path.join(path.dirname(sqliteDatabaseFile), "system-logs"),
  );
  await systemLog.init();
  const resolvedAccessAuth =
    accessAuth ||
    new AccessAuthService({
      store,
    });
  const resolvedUpdateChecker = updateChecker || new UpdateChecker();
  const resolvedRequestScheduler =
    requestScheduler ||
    new UpstreamRequestScheduler({
      maxConcurrency: 2,
      minIntervalMs: 250,
      maxRetries: 3,
      logger: (entry) => systemLog.append(entry),
    });
  const resolvedImageCache =
    imageCache ||
    new ImageCache({
      dataDir: path.dirname(sqliteDatabaseFile),
      requestScheduler: resolvedRequestScheduler,
    });
  const resolvedScreenshotImport =
    screenshotImport ||
    new ScreenshotImportService({
      requestScheduler: resolvedRequestScheduler,
    });
  const resolvedAccountService =
    accountService ||
    new AccountService({
      dataDir: path.dirname(sqliteDatabaseFile),
      requestScheduler: resolvedRequestScheduler,
    });
  await resolvedAccountService.start();
  const service = new ReminderService({
    store,
    systemLog,
    accountService: resolvedAccountService,
    requestScheduler: resolvedRequestScheduler,
  });
  const resolvedRankingService =
    rankingService ||
    new RankingsService({
      requestScheduler: resolvedRequestScheduler,
    });
  const resolvedCatalogService =
    catalogService ||
    new CatalogService({
      requestScheduler: resolvedRequestScheduler,
    });
  const resolvedAppDiscoveryService =
    appDiscoveryService ||
    new AppDiscoveryService({
      requestScheduler: resolvedRequestScheduler,
    });
  const resolvedAccountSyncService =
    accountSyncService ||
    new AccountSyncService({
      store,
      accountService: resolvedAccountService,
      reminderService: service,
      screenshotImport: resolvedScreenshotImport,
      systemLog,
    });
  const resolvedTelegramBot =
    telegramBot ||
    new TelegramBotService({
      store,
      service,
      accountService: resolvedAccountService,
      accountSyncService: resolvedAccountSyncService,
      eventLog: store.eventLog,
      systemLog,
      logger: (entry) => systemLog.append(entry),
    });
  const server = http.createServer(
    createRequestHandler(
      service,
      resolvedScreenshotImport,
      store.eventLog,
      systemLog,
      resolvedAccountService,
      resolvedAccountSyncService,
      resolvedRankingService,
      resolvedCatalogService,
      resolvedAppDiscoveryService,
      resolvedImageCache,
      resolvedAccessAuth,
      resolvedUpdateChecker,
    ),
  );
  return {
    store,
    service,
    screenshotImport: resolvedScreenshotImport,
    accountService: resolvedAccountService,
    accountSyncService: resolvedAccountSyncService,
    rankingService: resolvedRankingService,
    catalogService: resolvedCatalogService,
    appDiscoveryService: resolvedAppDiscoveryService,
    imageCache: resolvedImageCache,
    accessAuth: resolvedAccessAuth,
    updateChecker: resolvedUpdateChecker,
    telegramBot: resolvedTelegramBot,
    eventLog: store.eventLog,
    systemLog,
    requestScheduler: resolvedRequestScheduler,
    server,
    stateFile: legacyStateFile,
    databaseFile: sqliteDatabaseFile,
  };
}

async function main() {
  const host = process.env.HOST || DEFAULT_HOST;
  const port = Number(process.env.PORT || DEFAULT_PORT);
  const {
    store,
    service,
    screenshotImport,
    accountService,
    accountSyncService,
    telegramBot,
    server,
    databaseFile,
  } = await createApplication();

  server.on("error", (error) => {
    console.error(`服务启动失败：${error.message}`);
    process.exitCode = 1;
  });

  server.listen(port, host, async () => {
    await service.start();
    await accountSyncService.start();
    telegramBot.start();
    console.log(
      `${APP_NAME}已启动：http://${host}:${port}（SQLite：${databaseFile}）`,
    );
  });

  let shuttingDown = false;
  const shutdown = async () => {
    if (shuttingDown) {
      return;
    }
    shuttingDown = true;
    service.stop();
    accountSyncService.stop();
    await telegramBot.stop();
    await accountService.stop();
    await screenshotImport.stop();
    server.close(async () => {
      await store.close();
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 5_000).unref();
  };
  process.once("SIGINT", () => void shutdown());
  process.once("SIGTERM", () => void shutdown());
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
