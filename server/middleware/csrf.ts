import { doubleCsrf } from 'csrf-csrf';
import type { Request } from 'express';

const {
    generateCsrfToken,
    doubleCsrfProtection,
} = doubleCsrf({
    getSecret: () => process.env.CSRF_SECRET!,
    getSessionIdentifier: (req: Request) => req.ip ?? "anonymous",

    cookieName: process.env.NODE_ENV === 'production'
        ? '__Host-psifi.x-csrf-token'
        : 'psifi.x-csrf-token',

    cookieOptions: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
    },
});

export { generateCsrfToken, doubleCsrfProtection };