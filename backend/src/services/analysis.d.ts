export declare class AnalysisService {
    analyzePost(postId: string, text: string): Promise<any>;
    private extractStructureMarkers;
    private guessHookType;
    aggregateInsights(): Promise<{
        topHooks: string[];
        avgTone: {};
        commonTopics: string[];
    }>;
    private getTopElements;
}
//# sourceMappingURL=analysis.d.ts.map