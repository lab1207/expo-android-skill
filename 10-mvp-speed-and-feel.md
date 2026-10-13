# 10 — MVP Speed + Feel (Idea → V1 Without Getting Stuck on UI)

Goal: Finish a usable first version fast. Backend is usually easier. UI + flow is where most projects die. This guide kills that.

Process only. No app names. No feature lists. Universal for any app.

---

## The Real Problem

Most people never ship V1 because they try to perfect every screen, every animation, and every edge case before the core loop works.

Rule: **Ship the core loop first. Pretty comes second. Fancy comes never (for V1).**

---

## Idea → V1 Rules (Non-Negotiable)

1. **One job only**  
   Write one sentence: *"A user opens the app and successfully does X."*  
   Everything else is later.

2. **Maximum screens for V1**  
   - Onboarding: 2–3 screens max (or skip if value is obvious)  
   - Core flow: 1–3 screens  
   - Settings / profile: 1 simple screen  
   - Empty + loading + error states for every list  
   Total target: **5–8 screens**, not 20.

3. **Core loop first**  
   Build the path that delivers value in under 60–90 seconds.  
   No secondary features until that path works on a real phone.

4. **UI is constrained, not designed from zero**  
   Always start from `09-ui-expensive.md` (theme + core components + preset).  
   Do not invent new visual systems while building V1.

5. **Definition of done for V1**  
   - Core action works end-to-end on real hardware  
   - Onboarding (if any) can be completed or skipped  
   - Empty / loading / error states exist  
   - Logs prove the flow  
   - Looks consistent (not necessarily perfect)

---

## Onboarding (Keep It Short)

Bad onboarding = users leave before they feel value.

### Rules
- 2–3 screens maximum for V1
- First screen = clear value (*"what you get"*), not features list
- Defer permissions until the moment they are needed
- Always allow Skip / Get Started early
- End onboarding by putting the user into the core action, not into an empty home

### Simple Structure
1. Value / promise  
2. One key benefit or personalization question (optional)  
3. CTA into the core loop

### Prompt Pattern
```
Build a 2–3 screen onboarding using only theme tokens and core components.
Show value first. Allow skip. End by navigating into the core action.
No long feature lists. No heavy animation.
```

---

## Customer Journey / Workflow (The Real UI)

UI is not screens. UI is the path the user walks.

For every app, write this before coding:

1. **Entry** (open app / after onboarding)
2. **Core action** (the one job)
3. **Success moment** (user feels value)
4. **Return path** (why they come back tomorrow)

If a screen does not serve one of these four, it does not belong in V1.

---

## Animation Rules (Feel, Not Decoration)

Animation is powerful only when it supports the flow. Random motion makes the app feel cheap or slow.

### When to Animate
| Situation | Decision |
|---|---|
| Tab switch, scroll, keyboard, frequent toggles | Platform default or none |
| Button press, list item select | Very short feedback (<150ms) |
| Sheet, modal, onboarding step, toast | Standard motion |
| Success / first-time delight | Small budget only |

### Hard Rules
- Prefer **Reanimated** + Gesture Handler for anything interactive
- Respect **reduced motion** (always)
- No animation longer than needed
- No animation that blocks the core action
- Press feedback on every primary button
- Avoid decorative loops, bouncing icons, or heavy page transitions in V1

### Prompt Pattern
```
Add motion only where it improves clarity or feedback.
Use Reanimated for interactive motion.
Keep it short, respect reduced motion, and do not delay the core action.
```

---

## Screenshot & Reference Apps (Safe Pattern)

Sharing a screenshot and saying *"build this"* is common and risky.

### Risks
- AI copies clutter, random spacing, or wrong hierarchy
- Breaks theme tokens and invents new colors
- Adds features that are not in V1 scope
- Looks like the screenshot on one phone size and breaks on others

### Safe Way to Use a Screenshot
Always say:
```
Use this screenshot as visual reference only.
Rebuild it using our theme tokens and existing core components from 09-ui-expensive.md.
Match hierarchy and intent, not exact pixels or extra decorations.
Stay inside V1 scope. Do not add new features.
```

---

## Competitive Feature Analysis & Clean-Room Deconstruction (The REA Pattern)

When analyzing competitor apps (or reference APKs / dumps like in `rea-target/`):

### 1. What to Extract (The 4 Functional Clues)
- **State Machine:** What are the exact steps? (e.g. Pick file → Validate → Upload progress → Conversion spinner → Receipt screen).
- **Edge Cases Handled:** What happens if the network drops? What does the quota limit screen say? How are batch files counted?
- **User Trust Touchpoints:** What reassurances do they show? (e.g. "Files deleted after 2 hours", "Encrypted connection").
- **Asset / Dimension Reference:** Inspect layout hierarchy and icon metaphors.

### 2. The Clean-Room Rule (Non-Negotiable)
- **Never copy decompiled code, layouts, or assets.** Decompiled Java/Smali from commercial apps cannot be pasted into your project (violates copyright and creates legal liability).
- **Clean-room translation:** Close the competitor app or APK. Write down the functional steps in plain English notes. Rebuild the entire feature from scratch in React Native / Expo using your own theme tokens and the Essential 8 Primitives.
- **Your Brand & Voice:** Use your own terminology, brand identity, and color palette.

---

## Making the App Usable + Sticky (V1 Level)

You do not need growth hacks for V1. You need a clear reason to return.

### Minimum Sticky Ingredients
- Fast path to the core action (under 60–90 seconds)
- Clear success moment after the core action
- Sensible empty states that invite the next action
- One reason to come back (saved data, streak, reminder, unfinished task, daily value)
- No dead ends

### What to Skip in V1
- Complex gamification
- Heavy social features
- Perfect animation systems
- Multiple onboarding paths
- Pixel-perfect marketing polish

---

## Speed Workflow (Use This Order Every Time)

1. Write the one-sentence job + core loop  
2. Pick preset from `09-ui-expensive.md`  
3. Create theme + 6–8 core components  
4. Build only the screens required for the core loop + short onboarding  
5. Test on real phone with the USB + logging loop  
6. Fix only blockers  
7. Ship V1  
8. Only then improve look, animation, and extra screens

---

## After V1 (v2, v10, v30…)

The strict screen-count limits are for shipping the first version. After V1 ships, those limits relax. The quality system does **not** relax.

### Still Required at Any Version
- `09-ui-expensive.md` strictly (theme tokens + core components + no hardcoded styles)
- Clear motion only when it helps (same animation rules)
- Real-device testing with the USB + logging loop
- Screenshot = reference only, rebuild with tokens/components

### What Changes After V1
- Screen count can grow
- More journeys / features are allowed
- Onboarding can be improved or segmented
- Motion can be richer if it still respects reduced motion and does not hurt clarity

---

## Prompt Pack (Copy-Paste)

**Start V1**
```
We are building V1 only.
One job: [sentence].
Use 09-ui-expensive.md + 10-mvp-speed-and-feel.md.
Maximum 5–8 screens. Core loop first. No extra features.
```

**After V1 / Later Versions**
```
We are past V1. Keep using 09-ui-expensive.md strictly
(theme tokens + core components + no hardcoded styles).
V1 screen limits no longer apply. Still prefer clear motion
and real-device testing from the skill.
```

**Onboarding**
```
Build 2–3 onboarding screens. Value first. Skip allowed. End in core action.
Theme tokens + core components only.
```

**From Screenshot / Reference**
```
Reference only. Rebuild with our theme and components. Match intent, not pixels. Stay in V1 scope.
```

**Motion**
```
Add only necessary motion. Reanimated for interactive parts. Short. Reduced-motion safe.
```

---

## When to Update This Guide

After any project that stalled on UI or overbuilt before the core loop worked:
- Add the missing rule (generalized)
- Keep lessons short and process-focused

This file exists to make finishing V1 normal, not rare — and to keep quality high after V1.
