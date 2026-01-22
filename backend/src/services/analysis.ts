import { prisma } from '../lib/prisma';
import { Signal } from '@prisma/client';

export class AnalysisService {
    async analyzePost(postId: string, text: string): Promise<Partial<Signal>> {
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
                structureMarkers: structureMarkers as any,
                topicAngle: mockAnalysis.topicAngle,
                tension: mockAnalysis.tension,
                payoff: mockAnalysis.payoff,
            }
        });

        return signal;
    }

    private extractStructureMarkers(text: string) {
        return {
            length: text.length,
            sentenceCount: text.split(/[.!?]+/).length - 1,
            hasBullet: text.includes('•') || text.includes('- ') || /^\d\./.test(text),
            questionDensity: (text.match(/\?/g) || []).length / text.length,
        };
    }

    private guessHookType(text: string): string {
        if (text.toLowerCase().includes('how to')) return 'list promise';
        if (text.includes('?')) return 'curiosity gap';
        if (text.toLowerCase().includes('data') || text.includes('%')) return 'data shock';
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
            avgTone: { /* compute average */ },
            commonTopics: latestSignals.map(s => s.topicAngle).slice(0, 5),
        };
    }

    private getTopElements(arr: string[]) {
        const counts = arr.reduce((acc, val) => {
            acc[val] = (acc[val] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 3).map(e => e[0]);
    }
}
