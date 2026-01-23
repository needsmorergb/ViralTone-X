export interface ContestEligibility {
    minWordCount: number;
    language: string;
    requiresOriginal: boolean;
    allowsAI: boolean;
}
export interface ComplianceCheck {
    hasHate: boolean;
    hasMisleading: boolean;
    hasExplicit: boolean;
    violatesPolicy: boolean;
    isSpam: boolean;
}
export declare const CONTEST_RULES: ContestEligibility;
export declare const PROHIBITED_CONTENT: string[];
export declare function checkEligibility(article: {
    wordCount: number;
    language: string;
    isOriginal: boolean;
}): boolean;
export declare function checkCompliance(content: string): ComplianceCheck;
export declare function calculateContestScore(article: {
    engagement: {
        likes: number;
        replies: number;
        reposts: number;
        quotes: number;
    };
    impressions: number;
    qualityScore: number;
}): number;
export interface ContestSubmissionPackage {
    article: {
        title: string;
        body: string;
        wordCount: number;
    };
    headline: string;
    thread: string[];
    eligibilityChecklist: {
        wordCount: boolean;
        language: boolean;
        original: boolean;
        compliant: boolean;
    };
}
//# sourceMappingURL=contest.d.ts.map