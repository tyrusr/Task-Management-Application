import { doubleCsrf } from 'csrf-csrf';
import type { Request, Response, NextFunction } from 'express';

type CsrfBundle = ReturnType<typeof doubleCsrf>;

let csrfBundle: CsrfBundle | null = null;

function initCsrf(): CsrfBundle {
    const secret = process.env.CSRF_SECRET;
    if (!secret) {
        throw new Error('CSRF_SECRET is undefined when initializing csrf-csrf');
    }

    const isProd = process.env.NODE_ENV === 'production';

    return doubleCsrf({
        getSecret: () => secret,
        getSessionIdentifier: (req: Request) => req.ip ?? 'anonymous',
        cookieName: isProd ? '__Host-psifi.x-csrf-token' : 'psifi.x-csrf-token',
        cookieOptions: {
            httpOnly: true,
            secure: isProd,
            sameSite: isProd ? 'strict' : 'lax',
        },
    });
}

function getCsrf(): CsrfBundle {
    if (!csrfBundle) {
        csrfBundle = initCsrf();
    }
    return csrfBundle;
}

export function generateCsrfToken(req: Request, res: Response) {
    return getCsrf().generateCsrfToken(req, res);
}

export function doubleCsrfProtection(req: Request, res: Response, next: NextFunction) {
    return getCsrf().doubleCsrfProtection(req, res, next);
}