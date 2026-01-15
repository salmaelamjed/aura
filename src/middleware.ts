import { authMiddleware } from "@clerk/nextjs";

export default authMiddleware({
  // المسارات العامة (متاحة للكل، مسجل أو غير مسجل)
  publicRoutes: [
    "/",
    "/auth(.*)", // صفحات sign-in و sign-up
    "/portal(.*)",
    "/images(.*)",
    "/favicon.ico",
   
  ],
  // المسارات اللي Clerk يتجاهلها تمامًا (مش محتاجة أي معالجة auth)
  ignoredRoutes: [
    "/chatbot",
    "/.well-known/appspecific/com.chrome.devtools.json", // طلب Chrome DevTools
    // أضف أي API routes خارجية لو عندك
  ],
});

export const config = {
  matcher: [
    "/((?!.+\\.[\\w]+$|_next).*)", // يتجاهل الملفات الثابتة (css, jpg, etc.)
    "/",
    "/(api|trpc)(.*)",
  ],
};
