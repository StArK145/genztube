import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

const isPublicRoute = createRouteMatcher([
  '/sign-in(.*)', 
  '/sign-up(.*)', 
  '/api/webhooks(.*)', 
  '/'
]);

// 1. Add 'async' here
export default clerkMiddleware(async (auth, request) => {
  if (!isPublicRoute(request)) {
    // 2. Add 'await' inside the parenthesis
    // This waits for the auth object to be ready before calling .protect()
    await auth.protect(); 
  }
});

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};