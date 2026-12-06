/** Chỉ cho chuyển hướng về đường dẫn nội bộ, chặn kiểu "//evil.com" hoặc URL tuyệt đối. */
export function safeNext(value: string | null | undefined): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) {
    return "/";
  }
  return value;
}
