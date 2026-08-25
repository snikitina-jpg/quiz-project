# Coffee Personality Quiz Requirements

## Project Overview

Build a web quiz for Basecamp Coffee called "Coffee Personality Quiz".

The quiz helps customers discover their coffee personality and get a matching drink recommendation. It should make Basecamp Rewards feel more personal, memorable, and connected to coffee discovery instead of only points.

## Target User

Basecamp Coffee customers who joined or might join Basecamp Rewards, but do not yet feel emotionally connected to the loyalty program.

## Product Goal

Turn a generic rewards experience into a warm, personal discovery moment:

> Basecamp knows my taste and helps me find coffee I will love.

## Results

The quiz has 4 possible results.

### 1. Bold Explorer

**Coffee:** Double Espresso

**Tagline:** You live for intensity and discovery.

**Customer-facing copy:** You like bold choices, fast starts, and coffee with a clear point of view. Your Basecamp match is a Double Espresso: small cup, big energy.

### 2. Cozy Classic

**Coffee:** Medium Roast Drip

**Tagline:** Comfort in every cup.

**Customer-facing copy:** You know what works, and you know the value of a steady ritual. Your Basecamp match is a Medium Roast Drip: warm, familiar, and quietly excellent.

### 3. Sweet Enthusiast

**Coffee:** Caramel Latte

**Tagline:** Life is too short for bitter.

**Customer-facing copy:** You bring warmth, fun, and a little treat-yourself energy. Your Basecamp match is a Caramel Latte: soft, sweet, and easy to love.

### 4. Zen Minimalist

**Coffee:** Single-Origin Black Coffee

**Tagline:** Simple. Clean. Perfect.

**Customer-facing copy:** You prefer clarity over clutter and craft over noise. Your Basecamp match is a Single-Origin Black Coffee: focused, clean, and full of character.

## Result Display

Show one primary recommendation.

Do not show percentages in the first version. Keep the result simple and memorable.

## Visual Style

Use a warm, cozy Basecamp style:

- Cream or warm off-white background
- Forest green accents
- Coffee brown and natural wood tones
- Friendly, clean typography
- Calm spacing and simple layout
- No cold corporate feeling
- No aggressive sales language

The quiz should feel like a local coffee shop that knows your name, not a generic rewards app.

## Images

Skip images for the first version to move faster.

Images can be added later during iteration.

## Icons

Use icons next to answer options and/or result cards if the chosen UI stack supports them easily.

Icons should support comprehension and polish, not distract.

## Quiz Logic

Each answer maps to one result personality.

At the end:

1. Count how many answers map to each personality.
2. Pick the personality with the highest score.
3. If there is a tie, choose the personality from the tied group that appeared earliest in the user's answer sequence.
4. Show the matching personality, drink recommendation, tagline, and short description.

## Questions

### Question 1

**Prompt:** Your ideal morning starts with...

- A quick spark and a clear mission. -> Bold Explorer
- A familiar routine that feels calm and steady. -> Cozy Classic
- Something warm, sweet, and a little indulgent. -> Sweet Enthusiast
- Quiet space, no rush, no extra noise. -> Zen Minimalist

### Question 2

**Prompt:** A friend asks you to pick the weekend plan. You choose...

- A new place no one has tried yet. -> Bold Explorer
- A favorite neighborhood spot. -> Cozy Classic
- Brunch, dessert, and good conversation. -> Sweet Enthusiast
- A slow walk and one excellent cup of coffee. -> Zen Minimalist

### Question 3

**Prompt:** Pick a movie-night vibe.

- Fast, intense, maybe a little chaotic. -> Bold Explorer
- Cozy, familiar, rewatchable. -> Cozy Classic
- Romantic, funny, or full of comfort. -> Sweet Enthusiast
- Quiet, beautiful, and carefully made. -> Zen Minimalist

### Question 4

**Prompt:** When you try something new, you usually...

- Go straight for the boldest option. -> Bold Explorer
- Start with the safe classic. -> Cozy Classic
- Choose whatever sounds most fun. -> Sweet Enthusiast
- Ask what has the cleanest, purest flavor. -> Zen Minimalist

### Question 5

**Prompt:** Your desk or workspace is usually...

- Full of ideas, notes, and momentum. -> Bold Explorer
- Comfortable, practical, and lived-in. -> Cozy Classic
- Cheerful, colorful, and personal. -> Sweet Enthusiast
- Minimal, organized, and calm. -> Zen Minimalist

### Question 6

**Prompt:** At Basecamp, you want the barista to recommend...

- The strongest thing on the menu. -> Bold Explorer
- The house favorite that never misses. -> Cozy Classic
- Something creamy, sweet, and happy. -> Sweet Enthusiast
- The cleanest single-origin brew available today. -> Zen Minimalist

## Tone

Customer-facing text should be:

- Warm
- Human
- Lightly playful
- Clear
- Local coffee shop, not corporate chain

Avoid:

- Overly formal language
- Excessive hype
- Generic loyalty-program wording
- Pressure or urgency

## Success Criteria For First Build

- User can start the quiz.
- User can answer all questions.
- Progress is visible.
- User receives one result.
- Result includes personality, coffee recommendation, tagline, and copy.
- User can restart the quiz.
- The experience feels warm and Basecamp-specific.
