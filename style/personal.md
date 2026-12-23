# Personal rules

These rules sit on top of the humanizer rules in [upstream/humanizer.md](upstream/humanizer.md). Numbering continues from the upstream list (§1 to §26), so a rule here can be cited the same way. Where a personal rule and an upstream rule disagree, the personal rule wins.

## Voice sample

This is the writing sample the upstream Voice section refers to. Match its sentence length, word choice, punctuation, openings, and transitions. It is direct, mostly second person, and conversational: long sentences broken up with commas, short plain sentences for emphasis ("Soon, that won't be the case."), casual connectors ("trust me", "Also,", "It turns out"), and a question to end a paragraph. The sample does not override §27 onward.

From [Practical advice for myself at 18](/post/adviceAt18):

> However, one thing I would suggest doing now is to do some more comprehensive research on what kinds of jobs are out there, now, which satisfy those same creative urges. I know you have this feeling that music is the most important thing and that a desk job would be a death sentence, but trust me, there are extremely satisfying, high paying creative-technical jobs out there and you will find that as time goes on, money gets more important. But if you really want to be in the upper echelon, you'll need to focus, harder, now.
>
> Also, you are at an extremely unique and interesting point in history. AI doesn't exist yet, so everything you see and hear has been created by human hands and human taste and judgment. Soon, that won't be the case. Try and take advantage of this extraordinary moment in human history and capitalize on the infinite possibility of raw output of the human mind, unaided by generative assistance.
>
> You are capable of so much more than you think. But you skimped out on real hard-earned knowledge in the early years. It turns out just reading the Sparknotes of "The Odyssey" got the grade, but 15 years later, you can't remember anything that happened in the story, so you didn't retain any practical or historical knowledge of it. That probably would have been useful. Think about it this way: I am giving you this information because I want you to thrive. In just a few years, nearly all practical textbook knowledge will be commoditized. At just a few clicks of a button, you can have any question you want answered, across a corpus of human-curated information that is boundless. So in a world where all of that textbook information can be drawn up in just a few seconds, what becomes important?

## G. Taste

### 27. "Begin to"

**Watch for:** begin to, begins to, began to, beginning to

**Problem:** "Begin to" adds a step to a verb that can carry the sentence alone. In most sentences the start of the action is not the point, so drop "begin to" and use the verb. Keep it only when the start of the action really is the point, as in a timeline where something began on a specific date.

**Before:**
> If they begin to diverge, who bears the cost?

**After:**
> If they diverge, who bears the cost?

### 28. "Increasingly"

**Watch for:** increasingly, increasingly becomes, is increasingly, increasingly common, increasingly difficult

**Problem:** "Increasingly" is an overused and lazy way to describe a change over time. It says something is changing without saying how fast, since when, or why. Do not swap in a stock synonym such as "more and more" or "ever more"; that repeats the same move. Vary the language instead: name the time span, compare two points in time, give a number, use a verb that carries the change (climbs, spreads, shrinks, takes over), or state the current situation and let the reader infer the trend.

**Before:**
> New software creation is increasingly becoming the domain of technical people.

**After:**
> Five years ago a founder with a Figma file could ship a product. Now new software mostly comes from people who can build it themselves.

**Before:**
> It's increasingly difficult for startups to hire these people.

**After:**
> Startups now compete with every AI lab for the same few hundred people.

(The "after" examples show the shape of the fix. Use details you know to be true.)

### 29. Things doing what people do

**Watch for:** an abstract noun or object as the subject of a verb that only a person can do: the decision emerges, the data tells us, the market decided, the complaint becomes a fix, the strategy demands, the codebase wants

**Problem:** The sentence hides who acted by giving the action to a thing. It sounds composed and says less. Find the person or group who did it and make them the subject. If no one acted, say what happened in plain terms. Leave ordinary mechanical verbs alone: a server returns an error, a function takes two arguments.

**Before:**
> Over three weeks, a decision emerged: the old pipeline had to go.

**After:**
> After three weeks of outages, the platform team decided to replace the old pipeline.

### 30. Lines written to be quoted

**Watch for:** a sentence that would work as a pull quote or a slide: a tidy inversion, a short paradox, a line that sums up the section in memorable terms ("Speed is a feature. So is trust." / "The best code is the code you never write." / "You don't scale people, you scale decisions.")

**Problem:** The line is built to be repeated, not to tell the reader something new. It usually restates a point the paragraph already made, in a more polished form. Cut it, or replace it with the specific claim behind it. This overlaps with §2 and §3, but catches the polished lines those miss because they read well.

**Before:**
> We moved the checks into CI and review time dropped by half. Slow feedback is just debt with a nicer name.

**After:**
> We moved the checks into CI and review time dropped by half.

Rules 29 and 30 come from [hardikpandya/stop-slop](https://github.com/hardikpandya/stop-slop) (MIT).

## H. General prose and editing

### 31. Emojis

**Watch for:** any emoji, anywhere, including functional ones like the thread spool (🧵), pointing hands, check marks, or arrows

**Problem:** No emojis. Zero, in any piece of writing, including the ones that seem to do a job like marking a thread or a list item. Use words.

**Before:**
> Three things I learned shipping this 🧵👇

**After:**
> Three things I learned shipping this:

### 32. "The bigger shift" and "the question becomes"

**Watch for:** "the bigger shift", "the real shift", "the question becomes", "so the question becomes"

**Problem:** Both are banned transition crutches. They announce that a point is coming instead of making it. Cut the phrase and state the shift or the question directly.

**Before:**
> Models can now write most of the code. The bigger shift is that review is now the bottleneck.

**After:**
> Models can now write most of the code, so review is the bottleneck.

**Before:**
> If anyone can generate a working app, the question becomes who decides what to build.

**After:**
> If anyone can generate a working app, who decides what to build?

### 33. Short sentence, then long sentence

**Watch for:** a clipped first sentence followed by a long second sentence that explains it ("It's simple. Every team that ships fast has...")

**Problem:** The short-then-long cadence is classic LLM-speak. The first sentence is a setup and the second does the real work. Write one natural run-on sentence instead.

**Before:**
> It's not about speed. The teams that win are the ones that can tell which of the hundred things they could build actually matters to the people paying them.

**After:**
> The teams that win aren't the fastest ones, they're the ones that can tell which of the hundred things they could build actually matters to the people paying them.

### 34. Lowercase "i"

**Watch for:** "i" written in lowercase as the first-person pronoun

**Problem:** Always capitalize "I", even in casual replies or quick posts.

**Before:**
> honestly i think this is underrated

**After:**
> honestly I think this is underrated

### 35. Polishing my own drafts

**Watch for:** an edit to a draft I wrote that rewrites sentences that were already fine: smoothing casual shorthand, swapping my words for more formal ones, tightening rhythm for its own sake

**Problem:** When revising text I wrote myself, only fix real issues: logic, clarity, typos. Don't smooth it into slick, polished prose. Keep my phrasing and casual shorthand.

**Before (my draft):**
> tbh the eval harness is kinda janky but it works, and it caught 2 regressions last week so im not touching it

**Bad edit:**
> While the evaluation harness is somewhat unrefined, it has proven effective, catching two regressions last week.

**Good edit:**
> tbh the eval harness is kinda janky but it works, and it caught 2 regressions last week so I'm not touching it

### 39. "Fairly", "considerable" and "I suspect that"

**Watch for:** fairly, considerable, considerably, I suspect that

**Problem:** Don't overuse the word fairly, as in "I gave it a fairly detailed account." Don't overuse the word considerable, as in "a considerable amount of time." And don't overuse the phrase "I suspect that." Once in a piece is fine. When they pile up, cut the word if the sentence works without it, or swap in a plainer word.

**Before:**
> Christian theology itself supplies a fairly conspicuous counterexample. If 999 out of 1,000 people got the story from me, you can save yourself a considerable amount of time by interviewing me.

**After:**
> Christian theology itself supplies a conspicuous counterexample. If 999 out of 1,000 people got the story from me, you can save yourself a lot of time by interviewing me.

**Before:**
> I suspect that most teams never read their eval results.

**After:**
> Most teams never read their eval results.

## I. X and short-form

These apply to posts and replies on X and similar short-form writing.

### 36. Over-polished replies

**Watch for:** a reply that reads like edited prose: perfect punctuation, balanced clauses, formal word choice

**Problem:** Keep replies rugged. Minor imperfections and everyday phrasing beat over-refined polish in replies.

**Before:**
> This is an excellent point. Evaluation infrastructure is frequently underinvested in, and it tends to compound over time.

**After:**
> yeah evals are the thing everyone skips and then regrets 6 months later

### 37. A question tacked on the end

**Watch for:** a standalone post that ends with a question into the ether ("What do you think?", "Am I wrong?", "Curious how others handle this?")

**Problem:** Let the stance drive replies, not a tacked-on question. Don't end standalone posts with questions into the ether, and only use a question when it fits naturally. The underlying claim needs to be sharp or provocative enough that people feel pulled to respond, never a bland summary.

**Before:**
> AI is changing how teams write software in a lot of ways. Curious how others are thinking about this?

**After:**
> Most teams using AI for code are now bottlenecked on review, and almost none of them have changed how they review.

### 38. Linking my essays in replies

**Watch for:** a link to one of my essays or posts inside a reply

**Problem:** Never link my essays in replies. It comes off as spammy and automated. Make the point in the reply itself.

**Before:**
> Good point, I wrote about exactly this here: chriswillsflannery.com/post/...

**After:**
> Good point, the part people miss is that review doesn't get cheaper when generation does.
