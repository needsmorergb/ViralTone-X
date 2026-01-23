import { Router } from 'express';
import { xAppClient } from '../lib/x.js';
import { prisma } from '../lib/prisma.js';
const router = Router();
// OAuth 2.0 flow
router.get('/x', async (req, res) => {
    const { url, codeVerifier, state } = xAppClient.generateOAuth2AuthLink(process.env.X_CALLBACK_URL, { scope: ['tweet.read', 'users.read', 'offline.access'] });
    // In a real app, store state and codeVerifier in session
    // For this demo, we'll assume a simpler persistence or ephemeral store
    res.json({ url });
});
router.get('/callback', async (req, res) => {
    const { code, state } = req.query;
    // Verify state...
    // const { client: userClient, accessToken, refreshToken, expiresIn } = await xAppClient.loginWithOAuth2({
    //   code: code as string,
    //   codeVerifier: '...', 
    //   redirectUri: process.env.X_CALLBACK_URL!,
    // });
    // Store tokens in DB
    res.send('Authenticated! You can close this window.');
});
export default router;
//# sourceMappingURL=auth.js.map