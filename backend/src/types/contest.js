// Contest eligibility and compliance rules for X Top Article contest
export const CONTEST_RULES = {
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
export function checkEligibility(article) {
    return (article.wordCount >= CONTEST_RULES.minWordCount &&
        article.language === CONTEST_RULES.language &&
        article.isOriginal === CONTEST_RULES.requiresOriginal);
}
export function checkCompliance(content) {
    const lowerContent = content.toLowerCase();
    return {
        hasHate: PROHIBITED_CONTENT.some(term => lowerContent.includes(term)),
        hasMisleading: false, // Implement with AI content analysis
        hasExplicit: false, // Implement with AI content analysis
        violatesPolicy: false, // Implement with policy checker
        isSpam: false, // Implement with spam detection
    };
}
export function calculateContestScore(article) {
    // Weight Verified Home Timeline impressions heavily
    const impressionScore = Math.log1p(article.impressions) * 2.0;
    // Engagement signals
    const engagementScore = Math.log1p(article.engagement.likes) * 1.2 +
        Math.log1p(article.engagement.reposts) * 1.5 +
        Math.log1p(article.engagement.replies) * 1.3 +
        Math.log1p(article.engagement.quotes) * 1.6;
    // Quality multiplier
    const qualityMultiplier = article.qualityScore / 100;
    return (impressionScore + engagementScore) * qualityMultiplier;
}
//# sourceMappingURL=contest.js.map