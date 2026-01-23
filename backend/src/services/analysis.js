import { prisma } from '../lib/prisma.js';
export class AnalysisService {
    async analyzePost(postId, text) {
        console.log(`Analyzing post: ${postId}`);
        // In a real app, this calls an LLM (Gemini/OpenAI)
        // For this build, I'll implement the structure markers discovery and mock the LLM part
        const structureMarkers = this.extractStructureMarkers(text);
        // Mocking LLM extraction for hook and tone
        const mockAnalysis = {
            hookType: this.guessHookType(text),
            toneVector: {
                confident: Math.floor(Math.random() * 100),
                playful: Math.floor(Math.random() * 100),
                urgent: Math.floor(Math.random() * 100),
            },
            topicAngle: "Extracted Topic Angle",
            tension: "What people misunderstand",
            payoff: "The insight gained",
        };
        const signal = await prisma.signal.create({
            data: {
                postId,
                hookType: mockAnalysis.hookType,
                toneVector: mockAnalysis.toneVector,
                structureMarkers: structureMarkers,
                topicAngle: mockAnalysis.topicAngle,
                tension: mockAnalysis.tension,
                payoff: mockAnalysis.payoff,
            }
        });
        return signal;
    }
    extractStructureMarkers(text) {
        return {
            length: text.length,
            sentenceCount: text.split(/[.!?]+/).length - 1,
            hasBullet: text.includes('•') || text.includes('- ') || /^\d\./.test(text),
            questionDensity: (text.match(/\?/g) || []).length / text.length,
        };
    }
    guessHookType(text) {
        if (text.toLowerCase().includes('how to'))
            return 'list promise';
        if (text.includes('?'))
            return 'curiosity gap';
        if (text.toLowerCase().includes('data') || text.includes('%'))
            return 'data shock';
        return 'narrative cold-open';
    }
    async aggregateInsights() {
        const latestSignals = await prisma.signal.findMany({
            orderBy: { createdAt: 'desc' },
            take: 50,
        });
        // Compute median tone, top hooks, etc.
        // This will be used by the WriterService
        return {
            topHooks: this.getTopElements(latestSignals.map(s => s.hookType)),
            avgTone: { /* compute average */},
            commonTopics: latestSignals.map(s => s.topicAngle).slice(0, 5),
        };
    }
    getTopElements(arr) {
        const counts = arr.reduce((acc, val) => {
            acc[val] = (acc[val] || 0) + 1;
            return acc;
        }, {});
        return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 3).map(e => e[0]);
    }
}
//# sourceMappingURL=analysis.js.map