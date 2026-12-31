import { Router, type Request, type Response } from "express";
const router: Router = Router();
import { generateCsrfToken } from '../middleware/csrf.js'

router.get('/csrf-token', (req: Request, res: Response) => {
    try {
        const csrfToken = generateCsrfToken(req, res);
        res.status(200).json({ csrfToken });
    } catch (err) {
        console.error("CSRF error:", err);
        res.status(500).json({ error: "Server error during CSRF generation" });
    }
    
});

export default router;