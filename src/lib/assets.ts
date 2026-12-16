export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBasePath(src: string | null | undefined): string {
  if (!src) return "";
  if (
    src.startsWith("http://") ||
    src.startsWith("https://") ||
    src.startsWith("data:")
  ) {
    return src;
  }
  if (BASE_PATH && src.startsWith(BASE_PATH + "/")) {
    return src;
  }
  if (src.startsWith("/")) {
    return `${BASE_PATH}${src}`;
  }
  return src;
}
