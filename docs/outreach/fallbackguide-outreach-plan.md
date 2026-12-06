# FallbackGuide Outreach Plan

Prepared: 2026-07-21  
Goal: recruit high-quality beta testers, earn credible creator feedback, and refine the public story for FallbackGuide before broader launch.

## Executive Summary

FallbackGuide should launch outreach as a feedback campaign, not a promotion campaign. The niche is receptive to offline readiness, family safety, practical preparedness, and gear/app reviews. It is much less receptive to AI-first language, broad product promotion, or cold Reddit posting.

The refined campaign should use three tracks:

1. Permissioned community testing: r/TestFlight first, r/iosapps megathread when eligible, r/preppers only through modmail, and no cold posting in communities that ban product feedback or apps.
2. Creator beta cohort: micro and mid-size creators who already review apps, gear, offline knowledge, family preparedness, or safety tools.
3. Credibility assets: a short PDF/deck, a creator-specific landing page, scenario screenshots, and a feedback form before approaching bigger channels.

Primary positioning:

> FallbackGuide is an offline-first family readiness app that keeps practical emergency guidance available on your phone when the signal drops.

Secondary product fact:

> It uses a private on-device AI model so questions can be answered without cloud access.

Avoid leading with:

> Offline Survival AI

That phrase can stay on the website as brand shorthand, but it should not be the first line in outreach to Reddit communities or practical family-preparedness creators.

## Current Source Inputs

This plan refines:

- The attached `FallbackGuide - Outreach Landscape Map` document.
- The live FallbackGuide site/repo copy in `/Users/boazl/.openclaw/workspace/ArkOne`.
- Local FallbackGuide memory: product is canonically `FallbackGuide`, live at `fallbackguide.com`, local folder remains `ArkOne`.
- Fresh web checks run 2026-07-21.

Important note: direct Reddit API checks were blocked by network policy during this refresh. The plan uses current web search summaries and the previously attached live `about.json` / rules work, but final posting should still include a human sidebar check while logged into Reddit.

## Research Updates That Change The Plan

### 1. r/betatests should be downgraded

The earlier report treated r/betatests as a zero-risk beta channel. Fresh search indicates current rules may restrict it to Reddit-native Devvit or Reddit Data API apps, with external app testing requests prohibited.

Decision: do not use r/betatests unless a logged-in sidebar check contradicts this. Replace it with r/TestFlight, r/iosapps App Shelf, Indie Hackers, Hacker News `Show HN` only when product is usable, and relevant app-review newsletters.

Source: https://www.reddit.com/r/betatests/comments/1ufs2a9/community_rules/

### 2. r/TestFlight remains the cleanest first community

r/TestFlight is still purpose-built for TestFlight apps. It requires appropriate app flair, discourages reposting the same app, and expects updates in the original thread comments.

Decision: post once with a specific feedback ask and maintain the thread.

Source: https://www.reddit.com/r/TestFlight/

### 3. r/preppers is valuable but risky

r/preppers bans advertising/self-promotion and AI-generated content. It allows product references only when they are not announcement-style posts. Moderator authorization is the only sane path for a product feedback thread or AMA.

Decision: send modmail first. Do not post the beta link cold.

Source: https://www.reddit.com/r/preppers/

### 4. r/iosapps is useful, but only in the App Shelf lane

r/iosapps appears to restrict AI-wrapper/generative AI apps from the main feed and pushes developers without local karma or AI-heavy apps into the App Shelf Megathread using a structured format.

Decision: earn local karma first if possible, then use App Shelf. Describe FallbackGuide as offline readiness with on-device private assistance, not an AI wrapper.

Sources:

- https://www.reddit.com/r/iosapps/comments/1t00stp/riosapps_moderation_update_improving_post_quality/
- https://www.reddit.com/r/iosapps/comments/1tvro09/megathread_the_app_shelf_june_2026/

### 5. TheUrbanPrepper is the strongest creator fit

TheUrbanPrepper has direct audience-product fit: urban/family preparedness, methodical reviews, and prior coverage of the Prepper Disk offline knowledge device.

Decision: make him the first custom creator email, with a reviewer kit and an explicit "please be critical" ask.

Sources:

- https://www.youtube.com/watch?v=GqOqbNFWbxQ
- https://www.prepperdisk.com/

### 6. The Prepared is credibility, not volume

The Prepared has a general contact email, strong review credibility, and does not seem to want generic guest posts or backlink requests.

Decision: pitch as "we are looking for a rigorous beta critique, not a sponsored post."

Source: https://theprepared.com/about/

## Outreach Positioning

### One-line public description

FallbackGuide is an offline-first family readiness app that keeps practical emergency guidance available on your phone when cell service and internet access are gone.

### Creator pitch

You already teach people how to prepare calmly. We built a private, offline phone assistant for the moment someone cannot search, call, or load a webpage. We are opening a small TestFlight beta and want honest criticism from people whose audiences actually care about practical readiness.

### Reddit pitch

I built an iOS TestFlight beta for offline emergency guidance and I am looking for practical feedback on the wording, scenarios, and usefulness when a phone has no signal. This is a feedback request, not a sale.

### Website headline recommendation

Current site: "The signal fades. Your guidance doesn't."  
Keep it.

Current tag: "Offline Survival AI"  
Use it as secondary branding only.

Suggested above-the-fold supporting copy:

> FallbackGuide keeps practical readiness guidance on your phone for outages, storms, travel, and off-grid situations. It works without signal, without cloud processing, and without needing an account.

Suggested creator landing page CTA:

> Review the beta

Suggested normal user CTA:

> Get early access

## Target Segments

### Segment A: Direct app/beta communities

Use for first tester recruitment and fast feedback.

Priority:

- r/TestFlight
- r/iosapps App Shelf Megathread
- TestFlight-focused Discords, if trusted and manually checked
- Indie Hackers product feedback
- Product Hunt launch later, not week 1

Avoid or delay:

- r/betatests unless verified safe
- r/preppers cold post
- r/TwoXPreppers
- r/Homesteading
- r/sailing
- r/hiking

### Segment B: Practical preparedness creators

Use for credible review, niche trust, and scenario quality feedback.

Priority:

1. TheUrbanPrepper
2. The Provident Prepper
3. Prepper's Paradigm
4. AlaskaGranny
5. Survival Know How
6. The Prepared
7. The Secure Dad
8. City Prepping
9. The Survival Mom
10. The Survival Podcast

### Segment C: Adjacent offline-use creators

Use after first practical testimonials exist.

Priority:

- Gone with the Wynns
- Sailing Zatara
- Sailing La Vagabonde
- Homemade Wanderlust
- Homesteading Family
- Melissa K. Norris

These are less prepper-native but better for normalizing FallbackGuide as everyday readiness instead of doomsday prep.

## Six-Week Timeline

### Week 0: Asset Readiness

Goal: make the pitch easy to evaluate.

Deliverables:

- Creator landing page or website section: `/creators` or `/beta-review`.
- 8-slide PDF/deck: what it is, why offline matters, product flow, scenarios, beta ask.
- One-page reviewer kit: TestFlight link, screenshots, three test scenarios, feedback form.
- Short feedback form: "What confused you?", "Would you trust this offline?", "What scenario did it fail?", "What would make this credible?"
- Tracking sheet with columns: target, fit, contact path, personalization hook, sent date, reply, next follow-up.

Exit criteria:

- Landing page has no AI-first headline.
- TestFlight install path is ready.
- At least 5 screenshots or a 30-60 second demo clip are ready.
- Boaz has approved the first 10 messages.

### Week 1: Low-Risk Tester Recruitment

Goal: get 20-50 beta applicants without risking niche communities.

Actions:

- Post once in r/TestFlight.
- Prepare r/iosapps App Shelf submission, but post only if account eligibility is met.
- Post in founder/product-feedback channels where product posting is normal.
- Send 5 micro-creator emails: Prepper's Paradigm, Survival Know How, Practical Preparedness, Frontier Preppers, Commsprepper.

Success metrics:

- 20 beta signups.
- 5 useful feedback responses.
- 3 clear product objections logged.

### Week 2: Creator Beta Cohort

Goal: get credible reviewers who will actually install and test.

Actions:

- Send personalized emails to TheUrbanPrepper, The Provident Prepper, AlaskaGranny, The Prepared, and The Secure Dad.
- Offer private TestFlight access and a short "reviewer scenario pack."
- Ask for critique first, public mention second.

Success metrics:

- 3 creator replies.
- 1 scheduled call or interview.
- 1 permission to quote feedback.

### Week 3: Reddit Permission Track

Goal: enter the big prepper communities without getting removed.

Actions:

- Send modmail to r/preppers asking whether a feedback thread is acceptable.
- Send modmail to r/selfreliance if the post is framed as research/feedback.
- Prepare a value-first post for r/PrepperFileShare, centered on free offline checklists rather than the app.
- Participate genuinely in relevant threads before linking anything.

Success metrics:

- 1 mod-approved thread or AMA.
- 20 additional beta signups.
- No removals or bans.

### Week 4: Mid-Tier Outreach

Goal: convert early proof into stronger pitches.

Actions:

- Follow up with non-responders using beta feedback data.
- Send City Prepping, The Survival Podcast, The Survival Mom, and Melissa K. Norris.
- Start adjacent-use pitches: boating/off-grid/travel creators.

Success metrics:

- 1 mid-tier creator tests.
- 1 podcast/interview opportunity.
- 1 quote or insight from early testers added to website/deck.

### Week 5-6: Public Credibility Push

Goal: move from private beta to public waitlist momentum.

Actions:

- Publish "What we learned from the offline readiness beta" as a blog/update.
- Update website with specific beta learnings.
- Prepare Product Hunt / Hacker News / broader app-community push only after the core beta story is clear.
- Re-approach macro creators with proof: signup count, strongest quotes, top fixed issue.

Success metrics:

- 100-250 waitlist/beta requests.
- 2 public creator mentions or interviews.
- 10 high-quality feedback responses from target personas.

## Website Refinement Brief

The website is visually strong and has a good core headline. The outreach problem is not design polish; it is trust and specificity.

Recommended additions:

1. Add a creator/reviewer page.
   Purpose: give influencers one clean place to see what to test, who it is for, and why their feedback matters.

2. Add "Test scenarios" above or near the app preview.
   Example scenarios: power outage at home, wildfire evacuation, roadside breakdown, off-grid cabin injury, hiking route decision.

3. Add "What FallbackGuide is not."
   Copy: not a 911 replacement, not medical/legal authority, not cloud-dependent, not a doomsday feed.

4. Add "Why offline matters."
   Keep this practical: signal loss, power outages, travel, overloaded networks, rural coverage gaps.

5. Reduce AI prominence in outreach landing pages.
   Replace first-touch "Offline Survival AI" with "Offline-first family readiness." Use "on-device AI" in the feature explanation.

6. Add reviewer proof as soon as available.
   Even one quote from a credible prepper, parent, homesteader, or off-grid traveler will outperform generic benefit claims.

## Presentation / PDF Structure

Recommended 8-slide deck:

1. FallbackGuide
   Offline-first readiness guidance for families when the signal drops.

2. The Problem
   Emergencies often remove the thing people depend on most: search, maps, cloud apps, and fast answers.

3. The Product
   A phone-first field guide that answers practical readiness questions offline, privately, and without an account.

4. Why Now
   More households are preparing for outages, storms, travel risk, grid interruptions, and overloaded networks, but most tools still assume connectivity.

5. Who It Is For
   Everyday-ready families, urban/suburban preppers, homesteaders, off-grid travelers, field teams, and safety-minded parents.

6. How The Beta Works
   TestFlight access, scenario-based testing, short feedback form, no paid ask.

7. Creator Fit
   Useful review angles: offline knowledge, practical family safety, privacy, emergency app stack, prepper app roundup.

8. The Ask
   Try three scenarios, tell us where it fails, and share only if it is useful to your audience.

## Priority Creator Outreach Drafts

### 1. TheUrbanPrepper

Subject: Offline readiness app for your beta critique?

Hi Cliff,

I am building FallbackGuide, an offline-first readiness app for iPhone that keeps practical emergency guidance available when cell service and internet access are gone.

I thought of you first because your Prepper Disk review showed exactly the kind of practical offline-knowledge testing we need. FallbackGuide is different: it runs on the phone itself, uses private on-device assistance, and is built for urban/suburban families who need calm guidance during outages, evacuation decisions, travel problems, and grid-down moments.

This is not a sponsorship ask. We are opening a small TestFlight beta and I would value a critical review: where it feels useful, where it feels untrustworthy, and what it would need before you would recommend it.

I can send a TestFlight invite, three suggested test scenarios, and a short reviewer brief.

Would you be open to trying it?

Boaz  
FallbackGuide  
https://fallbackguide.com

### 2. The Provident Prepper

Subject: Family preparedness beta for honest feedback

Hi Kylene and Jonathan,

I am building FallbackGuide, an offline-first family readiness app that keeps practical emergency guidance available on a phone when the signal drops.

Your "empowerment, not fear" approach is exactly the standard I want this product held to. The goal is not panic content or tactical fantasy. It is calm help for ordinary families during outages, storms, evacuation planning, off-grid travel, and moments when search is unavailable.

We are opening a small TestFlight beta and I would love your honest critique. The most useful feedback would be where the guidance feels practical, where it overreaches, and what would make it more trustworthy for families.

Could I send you the TestFlight link and a short reviewer scenario pack?

Boaz  
FallbackGuide  
https://fallbackguide.com

### 3. Prepper's Paradigm

Subject: Possible fit for your prepper apps coverage

Hi Elijah,

I saw your prepper app coverage and wanted to send something that may be directly relevant.

FallbackGuide is an offline-first readiness app for iPhone. It is built for the moment a person cannot search, call, or load a webpage, but still needs practical guidance for outages, evacuation decisions, field repairs, weather disruptions, or off-grid travel.

We are looking for beta testers who already understand the emergency app landscape. I am not asking for a promo post. I would value a blunt beta review: what feels useful, what is missing, and whether it deserves to be in a prepper app stack.

Can I send a TestFlight invite and three scenarios to try?

Boaz  
FallbackGuide  
https://fallbackguide.com

### 4. The Prepared

Subject: Rigorous beta critique for offline readiness app?

Hi The Prepared team,

I am building FallbackGuide, an offline-first readiness app that keeps practical emergency guidance available on a phone when internet access is unavailable.

I am reaching out because The Prepared has the kind of rational, evidence-minded voice this product needs before broader launch. I am not looking for a guest post or backlink. I am looking for a rigorous beta critique from people who can tell us what would make this trustworthy, useful, or not worth recommending.

The beta is iOS/TestFlight first. I can send a short reviewer kit with screenshots, scenarios, and the specific questions we are trying to answer.

Is there someone on your team who would be open to taking a look?

Boaz  
FallbackGuide  
https://fallbackguide.com

### 5. The Secure Dad

Subject: Offline safety app for family preparedness feedback

Hi Andy,

I am building FallbackGuide, an offline-first phone app for family readiness. It is designed for the moments parents worry about most: outages, travel problems, evacuation decisions, weather disruptions, and situations where the phone still works but the network does not.

Your Secure Dad audience feels like a strong fit because this is not a bunker product. It is practical family safety: what do I do next, what should I check, what should I avoid, and how do I keep calm when normal information channels are down?

We are opening a small TestFlight beta and I would value your critique, especially from a family-safety perspective. If it is useful, it could also make for a podcast conversation about modern preparedness without fear.

Can I send the beta link and a short reviewer brief?

Boaz  
FallbackGuide  
https://fallbackguide.com

### 6. AlaskaGranny

Subject: Practical preparedness app for calm beta feedback

Hi,

I am building FallbackGuide, an offline-first readiness app that keeps practical guidance available on a phone when the signal is gone.

Your videos have the calm, practical tone I want this product to earn. The beta is meant for ordinary people building real-world readiness: outages, stored supplies, storms, travel, and household decisions when normal information is unavailable.

I would love your honest feedback on whether it feels useful for everyday preparedness and what would make it clearer or more trustworthy.

Could I send you a TestFlight invite and a few suggested scenarios?

Boaz  
FallbackGuide  
https://fallbackguide.com

### 7. City Prepping

Subject: Offline readiness app for emergency app stack feedback

Hi Kris,

I am building FallbackGuide, an offline-first readiness app for phones. It is designed to keep practical guidance available during outages, evacuation decisions, travel disruptions, and other moments when people cannot rely on internet access.

City Prepping is one of the clearest fits because your audience already thinks seriously about practical emergency app stacks, urban readiness, and calm preparation.

We are opening a small TestFlight beta and I would value critical feedback before broader launch. I can send the beta link, screenshots, and three scenarios that show where we think the app should be useful.

Would you be open to testing it?

Boaz  
FallbackGuide  
https://fallbackguide.com

### 8. The Survival Mom

Subject: Family readiness app for offline emergencies

Hi Lisa,

I am building FallbackGuide, an offline-first family readiness app that keeps practical guidance available on a phone when cell service and internet access are gone.

I am reaching out because your audience is exactly who we are trying to serve: parents and households who want practical preparation without fear or drama.

We are opening a small TestFlight beta and looking for honest feedback from family-preparedness voices. The questions we care about are simple: does this feel useful, does it feel trustworthy, and what would make it better for real families?

Could I send a TestFlight invite and short scenario pack?

Boaz  
FallbackGuide  
https://fallbackguide.com

### 9. The Survival Podcast

Subject: Modern preparedness tool for offline guidance

Hi Jack,

I am building FallbackGuide, an offline-first readiness app for phones. The idea is simple: when search, cloud apps, and normal networks are unavailable, people should still have practical guidance in their pocket.

Your "live better even if nothing goes wrong" philosophy is a strong fit for how we want to position this. It is not fear content. It is a practical resilience tool for outages, storms, travel, off-grid living, and everyday continuity.

We are opening a small beta and I would value your feedback. If the product is interesting, I also think there may be a good conversation in the broader question: what should preparedness software look like when the cloud is unavailable?

Can I send the TestFlight link and a reviewer brief?

Boaz  
FallbackGuide  
https://fallbackguide.com

### 10. Gone with the Wynns

Subject: Offline guidance app for off-grid travel feedback

Hi Nikki and Jason,

I am building FallbackGuide, an offline-first phone app that keeps practical guidance available when internet access is gone.

I know your world is not "prepper YouTube" in the narrow sense, and that is why I think the feedback would be valuable. Off-grid travel, boat systems, weather windows, repairs, and remote decision-making are exactly the places where offline tools have to be clear and trustworthy.

We are opening a small TestFlight beta and I would love your critique from an off-grid travel perspective: where it helps, where it misses, and what would make it more useful in real remote conditions.

Could I send a TestFlight invite and a short scenario pack?

Boaz  
FallbackGuide  
https://fallbackguide.com

## Reddit / Community Drafts

### r/TestFlight post

Title:

FallbackGuide - offline emergency guidance for when your phone has no signal

Body:

I am opening a small TestFlight beta for FallbackGuide, an offline-first readiness app for iPhone.

The goal is simple: if cell service and internet access are unavailable, your phone should still have practical guidance for outages, storms, evacuation decisions, travel problems, and off-grid situations.

I am looking for feedback on:

- Whether the guidance feels useful in realistic scenarios.
- Where the app is confusing or overconfident.
- What emergency or preparedness scenarios are missing.
- Whether the offline/privacy positioning is clear.

This is a free beta and a feedback request. I am especially interested in practical criticism.

TestFlight: [insert link]  
Website: https://fallbackguide.com

### r/iosapps App Shelf format

App:

FallbackGuide

Brief:

FallbackGuide keeps practical emergency guidance available on your iPhone when cell service and internet access are unavailable.

A. Problem:

Most emergency apps, search engines, maps, and help pages assume you still have signal. In outages, travel disruptions, storms, or rural/off-grid situations, that assumption breaks.

B. Better:

FallbackGuide is built around offline use, privacy, and practical scenario guidance. It is not a social feed or cloud chatbot. The goal is useful answers when the network is gone.

C. Cost:

Free TestFlight beta for now. Looking for feedback before public release.

Feedback wanted:

- Is the product clear?
- Would you trust it offline?
- What scenario should be added?
- What feels confusing?

TestFlight: [insert link]  
Website: https://fallbackguide.com

### r/preppers modmail

Subject:

Question before posting: feedback request for offline readiness app beta

Message:

Hi mods,

I am building FallbackGuide, an offline-first readiness app for iPhone, and I wanted to ask before posting anything.

The app is meant to keep practical guidance available when cell service and internet access are gone: outages, storms, evacuation decisions, off-grid travel, and similar scenarios. We are opening a small free TestFlight beta and are looking for critical feedback from people who understand preparedness.

I understand that r/preppers does not allow advertising or product announcements, and I do not want to violate that. Would the mod team allow either:

1. A clearly disclosed feedback thread with no sales language.
2. A mod-approved AMA-style post about offline preparedness tools.
3. No post at all, in which case I will skip the subreddit.

If allowed, I would keep it focused on feedback questions, disclose my connection, and avoid promotional language.

Thanks for checking.

Boaz  
FallbackGuide  
https://fallbackguide.com

### r/selfreliance modmail

Subject:

Permission check: offline readiness app feedback request

Message:

Hi mods,

I am building FallbackGuide, an offline-first readiness app for iPhone, and I want to ask before posting.

The beta is free and the ask would be feedback, not a sale: does the app help with practical self-reliance scenarios when the internet is unavailable, and what would make it more trustworthy?

Would a disclosed feedback post be acceptable here, or would you prefer I skip the subreddit?

Boaz  
https://fallbackguide.com

### r/PrepperFileShare value-first post

Title:

Free offline-ready family outage checklist PDF

Body:

I put together a short offline-ready checklist for household outages: water, lighting, communication, documents, food, medications, and the first decisions to make when the signal is unreliable.

PDF: [insert direct PDF link]

I am sharing this because I am working on FallbackGuide, an offline readiness app, and this checklist is one of the practical resources behind the beta. No copyrighted material, no affiliate links, and I am happy to revise it if anything is missing or unclear.

Question for the group: what would you add to a phone-accessible offline checklist that someone could actually use during the first hour of an outage?

## Follow-Up Cadence

Use a tight three-message cadence for creators.

Day 0: personalized initial email.  
Day 5: one-sentence follow-up with a new reason.  
Day 12: close-the-loop follow-up.

### Follow-up 1

Subject: Re: Offline readiness app for your beta critique?

Hi [Name],

Quick follow-up. We are still keeping the beta small and I would especially value feedback from someone who already thinks carefully about [their specific niche: urban kits / family prep / app stacks / off-grid travel].

The ask is just to try three scenarios and tell us where it breaks.

Worth sending over?

Boaz

### Follow-up 2

Subject: Re: Offline readiness app for your beta critique?

Hi [Name],

I will close the loop here. If now is not a fit, no problem.

We are collecting beta feedback on whether FallbackGuide is actually useful when the network is gone. If you ever want to test it later, I would be glad to send the reviewer kit.

Boaz

## Tracking Sheet Columns

- Target
- Type
- Tier
- Fit score
- Contact URL/email
- Personalization hook
- Outreach angle
- Asset sent
- Date sent
- Follow-up 1
- Follow-up 2
- Status
- Reply notes
- Quote permission
- Next action

## Sources

- r/TestFlight: https://www.reddit.com/r/TestFlight/
- r/preppers: https://www.reddit.com/r/preppers/
- r/iosapps moderation update: https://www.reddit.com/r/iosapps/comments/1t00stp/riosapps_moderation_update_improving_post_quality/
- r/iosapps App Shelf examples: https://www.reddit.com/r/iosapps/comments/1tvro09/megathread_the_app_shelf_june_2026/
- r/betatests community rules: https://www.reddit.com/r/betatests/comments/1ufs2a9/community_rules/
- The Prepared about/contact context: https://theprepared.com/about/
- The Provident Prepper contact/about: https://theprovidentprepper.org/contact-us/
- TheUrbanPrepper Prepper Disk example: https://www.youtube.com/watch?v=GqOqbNFWbxQ
- Prepper's Paradigm contact/app coverage: https://preppersparadigm.com/contact/
- Prepper Disk product context: https://www.prepperdisk.com/
