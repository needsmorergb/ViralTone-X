import { v2Client } from '../lib/x.js';
import { prisma } from '../lib/prisma.js';
export class CollectorService {
    async collectRecentPosts(query, minEngagement, hoursWindow) {
        console.log(`Collecting posts for query: ${query}`);
        // Calculate start_time for X API
        const startTime = new Date(Date.now() - hoursWindow * 60 * 60 * 1000).toISOString();
        const searchResult = await v2Client.search(query, {
            'tweet.fields': ['public_metrics', 'created_at', 'author_id', 'entities', 'referenced_tweets'],
            max_results: 100,
            start_time: startTime,
        });
        const postsToStore = [];
        for (const tweet of searchResult.data.data || []) {
            const metrics = tweet.public_metrics;
            if (!metrics)
                continue;
            const engagement = (metrics.like_count || 0) + (metrics.retweet_count || 0);
            if (engagement >= minEngagement) {
                postsToStore.push({
                    id: tweet.id,
                    text: tweet.text,
                    authorId: tweet.author_id,
                    createdAt: new Date(tweet.created_at),
                    likes: metrics.like_count || 0,
                    reposts: metrics.retweet_count || 0,
                    replies: metrics.reply_count || 0,
                    quotes: metrics.quote_count || 0,
                    impressions: metrics.impression_count || 0,
                    urls: tweet.entities?.urls?.map(u => ({
                        url: u.expanded_url,
                        domain: new URL(u.expanded_url).hostname,
                    })) || [],
                });
            }
        }
        // Save to DB
        for (const post of postsToStore) {
            await prisma.post.upsert({
                where: { id: post.id },
                update: {
                    likes: post.likes,
                    reposts: post.reposts,
                    replies: post.replies,
                    quotes: post.quotes,
                    impressions: post.impressions,
                },
                create: {
                    id: post.id,
                    text: post.text,
                    authorId: post.authorId,
                    createdAt: post.createdAt,
                    likes: post.likes,
                    reposts: post.reposts,
                    replies: post.replies,
                    quotes: post.quotes,
                    impressions: post.impressions,
                    urls: {
                        create: post.urls.map(u => ({
                            url: u.url,
                            domain: u.domain,
                        }))
                    }
                },
            });
        }
        return postsToStore.length;
    }
}
//# sourceMappingURL=collector.js.map