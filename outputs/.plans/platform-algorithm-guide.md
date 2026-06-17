# Plan: Social Media Algorithm Deep Research

**Topic:** How Instagram, YouTube, and TikTok recommendation algorithms function, and how influencers can understand each algorithm to explain why certain content works on one platform but not others.

**Slug:** `platform-algorithm-guide`

## Key Questions

1. How does each platform's recommendation/ranking algorithm technically work? (signals, model architecture, ranking stages)
2. What content features (format, length, topic, engagement patterns) does each algorithm favor?
3. How does each platform's business model (ad revenue, user retention, creator monetization) shape the algorithm's incentives?
4. What are the documented best practices from each platform for creators to maximize reach?
5. Why does the same content perform differently across platforms? (cross-platform content analysis)
6. What are the key differences in audience behavior and consumption patterns across platforms?

## Evidence Needed

- Official platform documentation / engineering blogs (Meta, YouTube, TikTok)
- Third-party research papers on recommendation system analysis
- Creator-facing guidance from platforms (Instagram, YouTube, TikTok creator accounts)
- Independent analyses (case studies of cross-platform content performance)
- News articles and interviews with platform executives about algorithm changes

## Scale Decision

This is a broad, multi-faceted comparison topic — NOT a narrow "what is X" explainer. Use **subagents** for decomposition:

- 4 researcher subagents (Instagram, YouTube, TikTok, cross-platform analysis)
- Concurrency: 4 (parallel platform research)

## Task Ledger

| # | Task | Owner | Status | Artifact |
|---|------|-------|--------|----------|
| T1 | Research Instagram's recommendation algorithm (signals, Explore/Reels/Feed ranking, business incentives, creator best practices) | researcher | pending | platform-algorithm-guide-research-instagram.md |
| T2 | Research YouTube's recommendation algorithm (discovery, Suggested Videos, Shorts, monetization incentives, creator playbook) | researcher | pending | platform-algorithm-guide-research-youtube.md |
| T3 | Research TikTok's recommendation algorithm (For You Page, virality signals, session dynamics, business model, creator tips) | researcher | pending | platform-algorithm-guide-research-tiktok.md |
| T4 | Research cross-platform content analysis: case studies of same content across platforms, audience behavior differences, content format adaptation strategies | researcher | pending | platform-algorithm-guide-research-cross-platform.md |
| T5 | Synthesis: write draft integrating findings | lead | pending | platform-algorithm-guide-draft.md |
| T6 | Verification pass | verifier | pending | platform-algorithm-guide-cited.md |
| T7 | Review pass | reviewer | pending | platform-algorithm-guide-verification.md |

## Verification Log

- [ ] All citations verified reachable
- [ ] No invented claims or unsourced benchmarks
- [ ] Cross-platform claims supported by evidence from T1-T4
- [ ] Provenance sidecar complete

## Decision Log

- Scale: multi-agent (4 researchers + verifier + reviewer)
- Output format: research brief in `outputs/platform-algorithm-guide.md`
- Paper/PDF parsing: skip (web-sourced research sufficient)
