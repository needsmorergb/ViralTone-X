# Contest-Aware Article Generation

## Overview
ViralTone X now includes specialized logic for the **X Top Article Contest** ($1M prize pool), ensuring all generated articles meet official eligibility requirements and maximize chances of winning.

## Contest Requirements

### Eligibility Criteria
- ✅ **Minimum Length**: 1,000+ words
- ✅ **Language**: English
- ✅ **Originality**: Must be original, not previously published
- ✅ **Platform**: Published directly on X.com
- ⚠️ **AI Usage**: Check real-time contest rules for AI-generated content policy

### Content Compliance
Articles are automatically checked for:
- ❌ Hate speech, harassment, discrimination
- ❌ Fraudulent or misleading claims
- ❌ Explicit or defamatory content
- ❌ Spam or platform manipulation
- ✅ X User Agreement compliance
- ✅ Content Monetization Standards

### Judging Metrics
The system optimizes for:
1. **Verified Home Timeline Impressions** (primary metric)
2. **Engagement** (likes, replies, reposts, quotes)
3. **Quality Score** (content depth, originality, value)

## Implementation

### Eligibility Filtering
Located in `backend/src/types/contest.ts`:
- `checkEligibility()`: Validates word count, language, originality
- `CONTEST_RULES`: Centralized contest configuration

### Compliance Checks
- `checkCompliance()`: Scans for prohibited content
- `PROHIBITED_CONTENT`: List of flagged terms and patterns

### Contest Scoring
- `calculateContestScore()`: Estimates contest performance
- Weights Verified Home Timeline impressions 2x
- Factors in engagement signals and quality multipliers

### Writer Service Updates
Located in `backend/src/services/writer.ts`:
- Generates 1,000+ word articles automatically
- Creates contest submission package including:
  - Full article (≥1,000 words)
  - Optimized headline for engagement
  - 5-8 post promotional thread
  - Eligibility checklist

## Contest Submission Package

Each generated article includes:

```typescript
{
  article: {
    title: string,
    body: string,      // ≥1,000 words
    wordCount: number
  },
  headline: string,    // Optimized for Verified Home Timeline
  thread: string[],    // 5-8 promotional posts
  eligibilityChecklist: {
    wordCount: boolean,
    language: boolean,
    original: boolean,
    compliant: boolean
  }
}
```

## Important Notes

1. **No Edits After Publishing**: Articles cannot be edited on X once published
2. **Real-time Rule Updates**: Check X's official contest page for latest AI policy
3. **Quality Over Quantity**: Focus on engagement-optimized, compliant content
4. **Verified Impressions**: Primary success metric for contest ranking

## Next Steps

- Monitor contest rule updates from @XCreators
- Test generated articles for compliance before publishing
- Track Verified Home Timeline impression performance
- Iterate on hooks and topics based on engagement data
