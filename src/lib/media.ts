export const S3_MEDIA_PREFIX =
  "https://seed-sense-public-files.s3.us-east-2.amazonaws.com/landing_website";

/**
 * Returns the public S3 URL for a media asset uploaded to the landing_website bucket prefix.
 *
 * Strips any leading slash, "images/", or "videos/" prefix so both
 * s3Media("email.jpeg") and s3Media("/images/email.jpeg") produce the exact same URL:
 * https://seed-sense-public-files.s3.us-east-2.amazonaws.com/landing_website/email.jpeg
 */
export function s3Media(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const filename = path.replace(/^\/?(images|videos)\//, "").replace(/^\//, "");
  return `${S3_MEDIA_PREFIX}/${filename}`;
}
