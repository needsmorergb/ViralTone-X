import { prisma } from '../lib/prisma.js';
export class RankerService {
    /**
     * score = log1p(likes)*1.0 + log1p(reposts)*1.2 + log1p(replies)*0.8 + log1p(quotes)*1.4
     * decay = exp(-hours_since_post / half_life_hours)
     */
    async rankPosts(halfLifeHours = 12) {
        const posts = await prisma.post.findMany({
            where: {
                createdAt: {
                    gte: new Date(Date.now() - 72 * 60 * 60 * 1000), // Last 3 days
                }
            }
        });
        const rankedPosts = posts.map(post => {
            const { likes, reposts, replies, quotes, createdAt } = post;
            const rawScore = Math.log1p(likes) * 1.0 +
                Math.log1p(reposts) * 1.2 +
                Math.log1p(replies) * 0.8 +
                Math.log1p(quotes) * 1.4;
            const hoursSincePost = (Date.now() - new Date(createdAt).getTime()) / (1000 * 60 * 60);
            const decay = Math.exp(-hoursSincePost / halfLifeHours);
            const finalScore = rawScore * decay;
            return { ...post, score: finalScore };
        });
        // Update scores in DB
        for (const post of rankedPosts) {
            await prisma.post.update({
                where: { id: post.id },
                data: { score: post.score }
            });
        }
        return rankedPosts.sort((a, b) => (b.score || 0) - (a.score || 0)).slice(0, 50);
    }
}
//# sourceMappingURL=ranker.js.map