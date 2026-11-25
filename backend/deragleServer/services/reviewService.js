import {saveReview} from "../repository.js";

export async function addReview(payload){
  
  const finalPayload = processPayload(payload);
  
  console.log("Final payload ");
  console.log(finalPayload);
  
  await saveReview(finalPayload);
  
  
}

function processPayload(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw new Error("Invalid payload");
  }

  const allowedTypes = [
    "general_feedback",
    "bug_report",
    "feature_request",
    "entity_request"
  ];

  const readString = (value, maxLength) => {
    if (typeof value !== "string") return null;

    const cleaned = value.trim();

    if (!cleaned || cleaned.length > maxLength) {
      return null;
    }

    return cleaned;
  };

  const readDimension = (value) => {
    if (
      !value ||
      typeof value !== "object" ||
      Array.isArray(value)
    ) {
      return null;
    }

    const { width, height } = value;

    if (
      !Number.isInteger(width) ||
      !Number.isInteger(height) ||
      width < 0 ||
      height < 0 ||
      width > 10000 ||
      height > 10000
    ) {
      return null;
    }

    return { width, height };
  };

  const diagnostics =
    payload.diagnostics &&
    typeof payload.diagnostics === "object" &&
    !Array.isArray(payload.diagnostics)
      ? payload.diagnostics
      : {};

  const type = allowedTypes.includes(payload.type)
    ? payload.type
    : null;

  const message = readString(payload.message, 5000);

  if (!type) {
    throw new Error("Invalid feedback type");
  }

  if (!message) {
    throw new Error("Message is required or invalid");
  }

  const devicePixelRatio =
    typeof diagnostics.devicePixelRatio === "number" &&
    Number.isFinite(diagnostics.devicePixelRatio) &&
    diagnostics.devicePixelRatio > 0 &&
    diagnostics.devicePixelRatio <= 10
      ? diagnostics.devicePixelRatio
      : null;

  const onlineStatus =
    typeof diagnostics.onlineStatus === "boolean"
      ? diagnostics.onlineStatus
      : null;

  // Keep only a local path, not a full URL or query parameters.
  const rawPath = readString(diagnostics.pagePath, 500);

  const pagePath =
    rawPath &&
    rawPath.startsWith("/") &&
    !rawPath.startsWith("//") &&
    !rawPath.includes("?") &&
    !rawPath.includes("#")
      ? rawPath
      : null;

  return {
    name: readString(payload.name, 100),

    entityName: readString(payload.entityName, 200),

    type,

    message,

    diagnostics: {
      platform: readString(diagnostics.platform, 50),

      browser: readString(diagnostics.browser, 50),

      browserVersion: readString(
        diagnostics.browserVersion,
        50
      ),

      screenSize: readDimension(diagnostics.screenSize),

      viewportSize: readDimension(diagnostics.viewportSize),

      devicePixelRatio,

      language: readString(diagnostics.language, 35),

      timezone: readString(diagnostics.timezone, 100),

      onlineStatus,

      connectionType: readString(
        diagnostics.connectionType,
        30
      ),

      pagePath
    },

    createdAt: new Date()
  };
}