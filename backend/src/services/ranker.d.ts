export declare class RankerService {
    /**
     * score = log1p(likes)*1.0 + log1p(reposts)*1.2 + log1p(replies)*0.8 + log1p(quotes)*1.4
     * decay = exp(-hours_since_post / half_life_hours)
     */
    rankPosts(halfLifeHours?: number): Promise<{
        score: number;
        id: string;
        text: string;
        authorId: string;
        createdAt: Date;
        likes: number;
        reposts: number;
        replies: number;
        quotes: number;
        impressions: number | null;
    }[]>;
}
//# sourceMappingURL=ranker.d.ts.map