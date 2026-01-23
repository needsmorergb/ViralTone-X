// Contest eligibility and compliance rules for X Top Article contest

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

export const CONTEST_RULES: ContestEligibility = {
    minWordCount: 1000,
    language: 'en',
    requiresOriginal: true,
    allowsAI: false, // Check real-time X contest updates
};

export const PROHIBITED_CONTENT = [
    'hate speech',
    'harassment',
    'discrimination',
    'extremist content',
    'fraudulent claims',
    'misleading information',
    'explicit content',
    'defamatory content',
    'spam',
    'platform manipulation',
];

export function checkEligibility(article: { wordCount: number; language: string; isOriginal: boolean }): boolean {
    return (
        article.wordCount >= CONTEST_RULES.minWordCount &&
        article.language === CONTEST_RULES.language &&
        article.isOriginal === CONTEST_RULES.requiresOriginal
    );
}

export function checkCompliance(content: string): ComplianceCheck {
    const lowerContent = content.toLowerCase();

    return {
        hasHate: PROHIBITED_CONTENT.some(term => lowerContent.includes(term)),
        hasMisleading: false, // Implement with AI content analysis
        hasExplicit: false, // Implement with AI content analysis
        violatesPolicy: false, // Implement with policy checker
        isSpam: false, // Implement with spam detection
    };
}

export function calculateContestScore(article: {
    engagement: { likes: number; replies: number; reposts: number; quotes: number };
    impressions: number;
    qualityScore: number;
}): number {
    // Weight Verified Home Timeline impressions heavily
    const impressionScore = Math.log1p(article.impressions) * 2.0;

    // Engagement signals
    const engagementScore =
        Math.log1p(article.engagement.likes) * 1.2 +
        Math.log1p(article.engagement.reposts) * 1.5 +
        Math.log1p(article.engagement.replies) * 1.3 +
        Math.log1p(article.engagement.quotes) * 1.6;

    // Quality multiplier
    const qualityMultiplier = article.qualityScore / 100;

    return (impressionScore + engagementScore) * qualityMultiplier;
}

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
