# Instagram Recommendation Algorithm — Comprehensive Research

> Research compiled June 2026. Sources include Meta transparency reports, Instagram Engineering blog posts, Adam Mosseri's public statements, Instagram for Creators documentation, and independent analysis.

---

## 1. Architecture: There Is No Single Algorithm

Instagram does not run "the algorithm." It runs **five separate AI-powered ranking systems**, one for each surface: **Feed, Reels, Stories, Explore, and Search**. Each has its own ranking logic, signal weights, and distribution rules.

> Source: Meta Transparency Center — "Instagram Feed AI System" (https://transparency.meta.com/features/explaining-ranking/ig-feed/)
> Source: Instagram for Creators — "See how Instagram algorithms can work for you" (https://creators.instagram.com/grow/algorithms-and-ranking)

As of 2026, the system involves **over 1,000 machine learning models** in production across Instagram (https://engineering.fb.com/2025/05/21/production-engineering/journey-to-1000-models-scaling-instagrams-recommendation-system/).

### 1.1 Model Architecture: The Funnel

Every surface follows a **three-stage funnel**:

1. **Retrieval** — A lightweight model (typically a **Two-Tower Neural Network**) narrows billions of candidates to ~500–1,500 relevant items using collaborative filtering, personalized PageRank, and two-tower sparse network sourcing.
   > Source: Meta Engineering — "Scaling the Instagram Explore Recommendations System" (https://engineering.fb.com/2023/08/09/ml-applications/scaling-instagram-explore-recommendations-system/)
   > Source: Meta Transparency Center — Instagram Explore AI System (https://transparency.meta.com/features/explaining-ranking/ig-explore/)

2. **Early-Stage Ranking (ESR)** — A two-tower neural network scores candidates on media-user similarity, narrowing to ~100 top items.
   > Source: Same Meta Explore Engineering post.

3. **Late-Stage Ranking (LSR)** — A **Multi-Task Multi-Label (MTML) neural network** predicts probabilities for multiple engagement types (P(like), P(comment), P(save), P(share), P(watch), P(negative)). These predictions are combined into a single **value model** (a log-linear formula) that produces the final rank score.
   > Source: Meta Engineering — Explore system post; also confirmed in Instagram Ranking Explained (https://about.instagram.com/blog/announcements/instagram-ranking-explained)

A 2025 Meta paper introduced **DV365**, an offline user embedding that captures long user history (up to ~40,000–70,000 past interactions) and is deployed across 15 production models including Reels, Feed, Explore, and Threads (https://arxiv.org/pdf/2506.00450).

### 1.2 The 2026 Signal Hierarchy

Adam Mosseri confirmed **three universal ranking signals** in January 2025, updated in an April 2026 livestream to add a fourth:

| Rank | Signal | Description | Cross-Surface Weight |
|------|--------|-------------|---------------------|
| 1 | **Watch Time** | Total time spent with content (including replays). Completion rate matters especially for Reels. | Highest across all surfaces |
| 2 | **Sends per Reach** | DM shares relative to impressions. Confirmed to carry **3–5× more weight than likes** for reaching non-followers. | Very High (discovery engine) |
| 3 | **Likes per Reach** | Ratio of likes to total impressions. More relevant for connected reach (followers). | Moderate |
| 4 | **Interest / Recency / Relationship / Frequency** (April 2026 update) | Interest = past engagement patterns; Recency = freshness boost; Relationship = DM/save history; Frequency = how often user opens the app. | Varies by surface |

> Source: LatestDevelopments — "Instagram Algorithm 2026: The 3 Ranking Factors Confirmed by Adam Mosseri" (https://latestdevelopments.com/instagram-algorithm-2026-the-3-ranking-factors-confirmed-by-adam-mosseri/)
> Source: PostEverywhere — "How the Instagram Algorithm Works in 2026 (Official)" (https://posteverywhere.ai/blog/how-the-instagram-algorithm-works)
> Source: CreatorFlow — "Instagram Algorithm 2026: What Changed (+ How to Adapt)" (https://creatorflow.so/blog/instagram-algorithm-2026/)

---

## 2. Surface-by-Surface Ranking

### 2.1 Feed

The Feed is a **connected-reach surface**: ~80%+ of content comes from accounts you follow. The system pulls **~500 candidate posts**, scores them, and ranks them by predicted value.

**Ranking signals (in order of importance per Likes.io telemetry and Mosseri's statements):**

| Signal Bucket | What It Measures | 2026 Weight Trend |
|--------------|------------------|-------------------|
| Relationship strength | DM history, saves, profile visits, comment replies | Dominant |
| Engagement velocity | Likes/comments/saves per minute in first 60–120 minutes | **Strongest change** — weight increased 20–25% in 2026 |
| Content-type match | Viewer's 30-day format preference (e.g., Reels vs. carousels) | High |
| Recency | Hours since publication (steep decay) | Moderate |
| Session-level feedback | Whether viewer has skipped similar posts this session | High |
| Predicted negative signals | "Not interested," hide, report (model updated March 2026) | Reduced |

> Source: Likes.io — "Instagram Algorithm 2026: How It Actually Ranks Your Content" (https://likes.io/blog/instagram-algorithm-2026)
> Source: Socialfy24 — "How the Instagram Algorithm Ranks Posts in 2026" (https://socialfy24.com/instagram-algorithm-2026/)

**Key change in 2026:** Engagement velocity in the **first 60–120 minutes** now outweighs nearly every other signal for Feed ranking. The algorithm uses this as a real-time proxy for distribution-worthiness. A 5K-follower account with 8% engagement rate consistently outreaches a 50K-follower account with 1% engagement rate.

### 2.2 Reels

Reels is **Instagram's primary discovery engine** — up to **80–90% of Reels views come from non-followers**. It is optimized for entertainment and discovery.

**The audition system (confirmed by Instagram for Creators):**

> Source: Instagram for Creators — "Helping creators of all sizes break through" (https://creators.instagram.com/blog/helping-creators-of-all-sizes-break-through)

1. Every eligible Reel is first shown to a small test audience (~100–500 viewers, mix of followers and non-followers with matching watch history).
2. If watch time, completion, and sends exceed thresholds, it expands to a wider audience.
3. This repeats: every viral Reel is one that kept passing successively larger tests.
4. Reach arrives in **waves** — a Reel can sit quiet for a day, then surge when a later test round lands.

**Ranking signals in order:**

| Signal | Weight | Notes |
|--------|--------|-------|
| Watch-through rate (hook) | ★★★★★ | 50%+ hook rate past 3s is the working benchmark |
| Completion rate + rewrites | ★★★★★ | 60%+ completion is baseline; 75%+ triggers breakout |
| Sends per reach (DM shares) | ★★★★★ | The most powerful signal for cold-audience expansion |
| Saves | ★★★★☆ | Indicates high-intent reference value |
| Audio page visits | ★★★☆☆ | Proxy for "inspired to create" |
| Comments (longer than 5 words) | ★★★☆☆ | Single-emoji comments discounted since 2024 anti-pod update |
| Likes | ★★☆☆☆ | Weighted lowest among all engagement signals |

> Source: CreatorHouse — "How the Instagram Reels Algorithm Actually Works (2026)" (https://creatorhouse.app/blog/how-instagram-reels-algorithm-works-2026)
> Source: Sydium — "How the Instagram Reels Algorithm Works in 2026" (https://sydium.com/blog/instagram-reels-algorithm)
> Source: SocialHipper — "Instagram Algorithm Decoded 2026" (https://www.socialhipper.com/blog/instagram-algorithm-decoded-2026)

**Originality classifier (October 2025):** Instagram deployed a classifier that identifies whether content is genuine first-party or recycled from elsewhere. Reposted content with visible watermarks, screen-recorded TikTok content, or content already on Instagram is deprioritized. Accounts posting **10+ reposts within 30 days** risk exclusion from recommendations entirely.

> Source: CreatorFlow — "Instagram Algorithm 2026" (https://creatorflow.so/blog/instagram-algorithm-2026/)
> Source: Likes.io — "Instagram Algorithm 2026" (https://likes.io/blog/instagram-algorithm-2026)

### 2.3 Stories

Stories are a **connected-reach surface only** — they serve existing followers. Ranking is primarily driven by **relationship strength** plus a **steep recency-decay** (hours, not days). The algorithm tries to show Stories from the ~20 accounts a user interacts with most.

> Source: MeetEdgar — "Instagram Algorithm Updates 2026" (https://meetedgar.com/blog/instagram-algorithm-updates)
> Source: SociaHive — "How the Instagram Algorithm Works in 2026" (https://www.sociahive.com/blog/instagram-algorithm-2026)

### 2.4 Explore

Explore is a **pure discovery surface** — 100% of content comes from accounts you don't follow. It runs on a sophisticated **collaborative filtering** engine:

1. Builds "seed accounts" from your interaction history.
2. Finds users with similar taste patterns and surfaces what they engage with.
3. Ranks candidates using an MTML model predicting P(like), P(save), P(share), P(click-through).
4. The final value model combines predicted probabilities with tunable weights (W_click, W_like, W_save, etc.).

**Key signals for Explore ranking:**
- **Completion rate** (95%+ is ideal for video)
- **Engagement velocity** relative to the creator's average
- **Content similarity** to the viewer's interest graph
- **Creator authority** (track record of Explore appearances)
- **Topical clustering** — content is grouped into interest clusters

> Source: Meta Engineering — "Scaling Instagram Explore" (https://engineering.fb.com/2023/08/09/ml-applications/scaling-instagram-explore-recommendations-system/)
> Source: VK Tech — "Instagram SEO: How to Rank Videos in 2026" (https://vktechai.com/instagram-seo-how-to-rank-videos-in-2026)
> Source: Clout Kings — "How the Instagram Algorithm Works in 2026" (https://cloutkings.com/blog/instagram-algorithm-explained-2026)

### 2.5 Search

Instagram Search functions as a **keyword-driven SEO engine**. Hashtags alone are no longer sufficient — the platform now looks at **keywords in captions, bios, usernames, and alt text**. The "Recent" tab in hashtag searches was removed, prioritizing top-performing content.

> Source: Instagram for Creators — "Tips for Improving Your Reach" (https://creators.instagram.com/blog/tips-for-improving-your-reach)
> Source: Branding and Buzzing — "Adam Mosseri's 2025 Playbook for Creators" (https://brandingandbuzzing.com/cracking-the-instagram-code-adam-mosseris-2025-playbook-for-creators/)

---

## 3. Content Features Instagram Favors

### 3.1 Format Hierarchy

| Format | Average Engagement | Primary Strength | Best For |
|--------|------------------|-----------------|----------|
| Carousels | 1.92% engagement rate | Saves (reference value) | Education, lists, step-by-step guides |
| Reels | 1.74% engagement rate | Reach (discovery to non-followers) | Entertainment, trend participation |
| Single images | 1.26% engagement rate | Connection | Personal updates, high-quality visuals |

> Source: CreatorFlow — "Increase Instagram Organic Reach: 10 Strategies" (https://creatorflow.so/blog/instagram-organic-reach-strategies-2026/) citing Hootsuite data.

### 3.2 Length

**Reels:** Must be **≤3 minutes** to be recommended. Data from Socialinsider across 15 million Reels shows Reels **under 15 seconds have 46% higher average engagement rate** than longer ones, because shorter format drives higher completion rates.

> Source: Sydium (https://sydium.com/blog/instagram-reels-algorithm)
> Source: Instagram for Creators — tips page.

### 3.3 Hashtags and SEO

- Hashtags now serve as **classification signals** — they help the AI understand topic, but are not primary distribution drivers.
- **Keywords in Name field, bio, captions, and alt text** are more important than hashtags alone for search discoverability.
- The **"Recent" tab was removed** from hashtag search results (Mosseri confirmed).

> Source: Later — "How to Hack the Instagram Algorithm in 2025" (https://later.com/blog/cheat-instagram-algorithm/)
> Source: Tribe Oman — "How to Increase Your Instagram Reach (2025 Playbook)" (https://www.tribeom.com/how-to-increase-your-instagram-reach-2025-playbook/)

### 3.4 Signals That Matter Most

**Universal hierarchy (confirmed by Mosseri, 2025–2026):**

1. **Watch Time** — Total minutes, including replays
2. **Sends per Reach** — DM shares (3–5× more weight than likes)
3. **Saves per Reach** — High-intent, reference-value signal
4. **Comments per Reach** — Meaningful comments (>5 words) weigh far more than emoji-only
5. **Likes per Reach** — Lightest weight; helpful for connected reach, minimal for discovery
6. **Profile visits and follows** — Post-view actions that signal intent

**Negative signals:** "Not interested," "Hide," "Report," rapid scrolling past content, and engagement bait ("like if you agree") which Instagram now penalizes explicitly.

> Source: LatestDevelopments (https://latestdevelopments.com/instagram-algorithm-2026-the-3-ranking-factors-confirmed-by-adam-mosseri/)
> Source: CreatorFlow (https://creatorflow.so/blog/instagram-organic-reach-strategies-2026/)

### 3.5 Resolution and Quality

Minimum **720p**, recommended **1080p**. Low-resolution content is deprioritized. Watermarked content from other platforms is actively downgraded by the originality classifier.

> Source: CreatorFlow — organic reach strategies (https://creatorflow.so/blog/instagram-organic-reach-strategies-2026/)

---

## 4. Business Model Incentives and How They Shape the Algorithm

### 4.1 Revenue Structure

Instagram generates revenue primarily through **advertising**, which accounts for the vast majority of its income:

- **2025 U.S. ad revenue:** $37.13 billion (24.4% increase YoY) — ~50.3% of Meta's total U.S. ad revenue
- **2026 projected U.S. ad revenue:** ~$42.52 billion — ~53.1% of Meta's U.S. income
- **Global annual ad revenue estimate:** $50B+ for Instagram, with Reels alone at a **$50B+ run rate** as of Q3 2025

> Source: ResourceRA — "Instagram Revenue (2026): From $0.5B to $83.6B Breakdown" (https://resourcera.com/data/social/instagram-revenue/)
> Source: AInvest — "Meta's Reels: A $50 Billion Run Rate" (https://www.ainvest.com/news/meta-reels-50-billion-run-rate-implications-future-social-media-advertising-2601/)

Ad formats span **Feed, Stories, Reels, and Explore**. Instagram also earns from **Shopping** (product tags, in-app checkout), **Subscriptions** ($0.99–$99.99/month), **Badges** ($0.99–$4.99 during Lives), **Gifts**, and **Meta Verified**.

> Source: Business Model Hub — "Instagram Business Model Explained" (https://businessmodelhub.in/instagram-business-model/)
> Source: Motley Fool — "How Does Instagram Make Money?" (https://www.fool.com/investing/how-to-invest/stocks/how-does-instagram-make-money/)

### 4.2 Algorithmic Incentives

The algorithm is shaped by these business realities:

1. **Watch time maximizes ad inventory.** The more time users spend, the more ads they see. This is the primary reason **watch time is the #1 ranking signal** across all surfaces.

2. **Sends/shares drive network effects and retention.** DM shares bring users back to the app and grow the network without paid acquisition. Hence sends carry 3–5× the weight of likes.

3. **Reels as the growth wedge.** Reels directly competes with TikTok. Instagram gives Reels preferential discovery distribution (80–90% non-follower views) to win the short-form video war. Reels monetization efficiency reached parity with Feed by late 2024 (https://businessmodelcanvastemplate.com/blogs/how-it-works/instagram-how-it-works).

4. **Creator monetization retains supply.** Instagram shares **55% of Reels ad revenue** with creators, plus offers performance bonuses. This keeps creators producing content on-platform rather than defecting to TikTok or YouTube. Mosseri acknowledged that creator monetization on Instagram remains primarily brand-deal dependent rather than platform revenue-share sustainable at scale (https://stationlm.com/analysis/b4373539-577b-4baa-98ba-c2ec5e7b63ee).

5. **The "originality" push protects moat.** By deprioritizing reposted content, Instagram forces creators to produce original work they can't easily cross-post to competitors, increasing switching costs.

6. **Interest-based distribution expands the ad surface.** The 2026 shift from follower-centric to interest-centric distribution (a 500-follower account reaching 50,000 people) increases total addressable inventory for ad breaks, benefiting Meta's bottom line.

> Source: SociaHive — "How the Instagram Algorithm Works in 2026" (https://www.sociahive.com/blog/instagram-algorithm-2026)
> Source: Medium / The Glasserie — "Engineered Markets / 03 — Instagram" (https://medium.com/@bhatnagar.grv/engineered-markets-03-instagram-232a60b255e8)

---

## 5. Official Creator Best Practices From Instagram

Compiled from Instagram for Creators documentation and Mosseri's public guidance:

### 5.1 Do's

1. **Create original content.** Original content receives **40–60% more distribution** than reposts. Avoid watermarks, screen recordings from other apps, or re-uploading content already on Instagram.
   > Source: Instagram for Creators — "Tips for Improving Your Reach" (https://creators.instagram.com/blog/tips-for-improving-your-reach)

2. **Hook viewers in the first 3 seconds.** Monitor your "View Rate" in Insights to measure how many viewers continue past 3 seconds. A hook rate of **50%+ is the working benchmark**.
   > Source: Instagram for Creators — "Helping creators of all sizes break through" (https://creators.instagram.com/blog/helping-creators-of-all-sizes-break-through)
   > Source: CreatorHouse — Reels algorithm deep dive (https://creatorhouse.app/blog/how-instagram-reels-algorithm-works-2026)

3. **Post consistently.** "One of the most effective ways to grow is to post consistently." The algorithm now requires sustained weekly signals rather than rewarding individual virality. **3–5 times per week minimum** is the recommended cadence.
   > Source: Instagram for Creators — breakthrough blog post; CreatorFlow — organic reach strategies.

4. **Make content that stands on its own.** Reels should make sense to people who don't know you. Use clear hooks, relatable narratives, and self-contained value.

5. **Use trending audio.** Incorporating audio can boost initial distribution by **10–30%**.
   > Source: SociaHive — algorithm guide (https://www.sociahive.com/blog/instagram-algorithm-2026)

6. **Optimize for Search.** "Making sure you include relevant keywords in your content, your caption, your bio, and your hashtags."
   > Source: Instagram for Creators — "Tips for Improving Your Reach"

7. **Encourage Favorites.** Ask top fans to add you to their Favorites list — content shows higher in their feeds.
   > Source: Same Instagram for Creators tips page.

8. **Use Trial Reels.** Test content with non-followers first before committing to full distribution.
   > Source: Instagram for Creators — "Create Engaging Content" (https://creators.instagram.com/create-engaging-content)

9. **Check Account Status.** Ensure your account is eligible for recommendations. If flagged, fix or request review.
   > Source: Instagram for Creators — "Tips for Improving Your Reach"

### 5.2 Don'ts

- **Don't repost with watermarks** — originality classifier deprioritizes or blocks.
- **Don't use engagement bait** ("like if you agree") — Meta confirmed this now **hurts reach**.
- **Don't overreact to single post performance** — Mosseri: "Don't overreact to any single post. Instead, double down on what consistently works."
- **Don't post low-resolution content** (<720p is deprioritized).
- **Don't post more than 9 reposts in a 30-day window** (10+ triggers recommendation exclusion).

### 5.3 What to Measure

Stop obsessing over follower count and raw views. Mosseri explicitly said **engagement rates matter more than reach**. Focus on:

| Metric | Why |
|--------|-----|
| **Save Rate** (Saves ÷ Reach) | High-intent, reference value |
| **Share Rate** (Shares ÷ Reach) | Primary discovery signal |
| **Reels Completion Rate** | 60%+ baseline, 75%+ breakout |
| **Hook Rate** (% watching past 3s) | Strongest early kill-switch |
| **Engagement per follower** | Connected health |
| **Non-follower reach %** | Discovery traction |

> Source: Storyboard18 — "Adam Mosseri says engagement rates matter more than reach" (https://www.storyboard18.com/digital/instagram-chief-adam-mosseri-says-engagement-rates-matter-more-than-reach-for-post-performance-99426.htm)
> Source: Social Samosa — "Adam Mosseri shares details to interpret Instagram performance insights" (https://www.socialsamosa.com/news-2/adam-mosseri-details-instagram-insights-11879038)

---

## 6. How the Algorithm Has Changed Over Time

### 6.1 Timeline

| Year | Change |
|------|--------|
| **2010** | Launch. Chronological feed (reverse chronological order). No ads. |
| **2016 (Mar)** | Instagram announces switch to algorithmic feed — "best posts first" based on interest, relationship, timeliness. Users missing 70% of feed content. |
| **2016 (Jun)** | Algorithmic feed rolls out to all users. |
| **2016 (Dec)** | Surpasses 600M MAU. |
| **2018** | First detailed public explanation of Feed algorithm: Interest, Recency, Relationship. |
| **2020 (Aug)** | Launch of Suggested Posts — a hybrid connected/unconnected system at the bottom of Feed. |
| **2022 (Jan)** | Following chrono + Favorites feeds announced (but cannot be set as default). |
| **2022 (Mar)** | Chronological feed options roll out globally. |
| **2023 (May)** | Instagram publishes full ranking explanation across Feed, Stories, Explore, Reels. Confirms separate algorithms per surface. |
| **2024 (Apr)** | Reels recommendation update — "leveling the playing field" for small creators. Anti-engagement-pod update penalizes short comments. |
| **2025 (Jan)** | Mosseri confirms 3 universal signals: Watch Time, Sends per Reach, Likes per Reach. |
| **2025 (Oct)** | **Originality classifier** rollout — deprioritizes reposted/watermarked content. |
| **2025 (Dec)** | Mosseri year-end memo: Instagram will prioritize "raw, real human content" over AI-generated material through 2026. |
| **2026 (Mar)** | "Not interested" model retrained — reduced false positives, ~15% reach uplift for affected creators. |
| **2026 (Apr)** | Mosseri livestream: updates signal picture to Interest, Recency, Relationship, Frequency. |
| **2026** | System reaches **1,000+ ML models** in production. |

> Source: TechCrunch — "Instagram is switching its feed from chronological to best posts first" (https://techcrunch.com/2016/03/15/filteredgram/)
> Source: TechCrunch — "Instagram's new algorithm goes live" (https://techcrunch.com/2016/06/03/instagrams-new-algorithm-that-puts-the-best-posts-first-goes-live-for-all/)
> Source: TechCrunch — "How Instagram's algorithm works" (2018) (https://techcrunch.com/2018/06/01/how-instagram-feed-works/)
> Source: TechCrunch — "Instagram launches chronological feeds" (https://techcrunch.com/2022/03/23/instagram-launches-chronological-and-favorites-feeds-for-all-users-but-they-cant-be-the-default/)
> Source: Instagram Blog — "Instagram Ranking Explained" (https://about.instagram.com/blog/announcements/instagram-ranking-explained)
> Source: CreatorFlow — 2026 algorithm changes (https://creatorflow.so/blog/instagram-algorithm-2026/)
> Source: Meta Engineering — "Journey to 1000 models" (https://engineering.fb.com/2025/05/21/production-engineering/journey-to-1000-models-scaling-instagrams-recommendation-system/)

### 6.2 Key Trends

1. **From chronological → algorithmic → multi-algorithm.** The biggest shift was 2016; the second was 2023–2025 when Instagram admitted it uses **multiple algorithms**, not one.

2. **From follower-centric → interest-centric.** 2026's most important change. A small account can now reach massive audiences if content matches user interests, flattening the traditional follower-count hierarchy.

3. **Public signals → private signals.** Likes declined in importance; DM shares and saves (private, intentional actions) now dominate.

4. **Post frequency → engagement density.** Consistency matters, but the first 60–120 minutes of engagement velocity have become the single dominant signal.

5. **Hashtags → keywords.** Instagram Search now functions like a search engine. Keyword optimization in captions, bios, and alt text matters more than hashtag selection.

6. **Originality premium.** The October 2025 originality classifier and ongoing deprioritization of reposted content represent the most significant single change to what content strategy works.

7. **Chronological as an option, not default.** Following and Favorites feeds exist but cannot be set as default — Instagram's research shows users are "more satisfied" with ranked feeds.

---

## Summary

The Instagram recommendation system in 2026 is a stack of five distinct AI ranking systems (Feed, Reels, Stories, Explore, Search), each with its own model architecture (Two-Tower retrieval → MTML ranking → value model scoring). The universal signal hierarchy is: **Watch Time > Sends per Reach > Saves per Reach > Comments > Likes**. The platform's $50B+ ad business incentivizes watch-time maximization (more ad inventory) and shareability (network growth), which is why DM shares now carry 3–5× the algorithm weight of likes. Instagram strongly favors original, short-form video (Reels under 15s see 46% higher engagement), explicit keyword SEO, and engagement velocity in the first 60–120 minutes. The platform has evolved from a chronological photo-sharing app (2010–2016) to an algorithmic feed (2016–2022) to a multi-surface interest-graph-driven discovery engine (2023–present), with the most recent shift being the deprioritization of reposted content via the originality classifier (October 2025) and the reinforcement of interest-based distribution over follower-based reach (2026).
