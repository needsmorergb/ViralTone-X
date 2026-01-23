import { TwitterApi } from 'twitter-api-v2';
import dotenv from 'dotenv';
dotenv.config();
// User auth client (OAuth 2.0)
export const getXUserClient = (accessToken) => {
    return new TwitterApi(accessToken);
};
// App auth client (for general searches if permitted)
export const xAppClient = new TwitterApi({
    appKey: process.env.X_API_KEY,
    appSecret: process.env.X_API_SECRET,
    accessToken: process.env.X_ACCESS_TOKEN,
    accessSecret: process.env.X_ACCESS_SECRET,
});
export const v2Client = xAppClient.v2;
//# sourceMappingURL=x.js.map