export declare class WriterService {
    generateArticle(insights: any): Promise<{
        id: string;
        updatedAt: Date;
        createdAt: Date;
        title: string;
        topicAngle: string;
        body: string;
        threadPosts: string[];
        headlines: string[];
        status: string;
        toneSummary: string | null;
    }>;
    uniquenessCheck(text: string): Promise<boolean>;
}
//# sourceMappingURL=writer.d.ts.map