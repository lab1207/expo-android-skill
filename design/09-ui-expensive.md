# 09 — World-Class UI/UX Engine: Make Any App Look Expensive (Free, No Paid Tools)

Goal: AI-generated screens stop looking AI-generated. Every screen feels intentional, tactile, distinctive, and world-class on real mobile devices and web apps.

This is process, not product. No app names. No feature lists. Universal for **ANY app on the planet** built now or in the future.

---

## Why Top Models (Google / Claude) Design Incredible UI: The Secret Formula

Top design models don't just "paint pixels" — they apply 5 foundational principles that transform generic code into a premium consumer experience:

1. **They Ban "AI Tells"**:  
   - No generic blue `#007bff` or washed-out gray `#f0f0f0`.  
   - No boring centered card with a hard 1px border floating on an empty screen.  
   - No robotic placeholder text ("Welcome to the app. Click below to continue.").  
   - No flat buttons that feel dead when tapped.

2. **They Ground UI in the Domain's Vernacular**:  
   - A finance app feels Swiss, crisp, and high-security.  
   - A spreadsheet tool feels dense, fast, and structured like Excel/Sheets.  
   - A health app feels calm, breathable, and low-anxiety.  
   - A developer tool feels dark, precise, and telemetry-focused.

3. **They Use Layered Depth (Color Elevation, Not Heavy Shadows)**:  
   Mobile screens are flat glass; depth is created by stepping surface tones:  
   `Canvas (Darkest) → Surface Card → Elevated Sheet → Highlight Pill`.

4. **They Treat Typography as a Design Asset**:  
   Headlines have tight tracking (`letterSpacing: -0.5`). Large numbers have visual punch. Body text has generous line heights. Labels are intentional.

5. **They Add Tactile Micro-Interactions**:  
   Interactive elements compress slightly on touch (`scale: 0.97` or `activeOpacity: 0.7`). Transitions feel alive.

---

## Non-negotiable rules (enforce in every prompt)

1. **Dual-Theme Token Parity (Light + Dark)**  
   Create `src/constants/theme.ts` (or `src/ui/theme.ts`) on day 1.  
   Always provide complete parallel definitions for `light` and `dark` schemes with **identical keys**.  
   Never hardcode colors, spacing, font sizes, or radii in screens. Always reference tokens.

2. **The "Ink" Rule for Contrast**  
   - On theme-adaptive surfaces (e.g. `theme.surface`), **always** use theme-adaptive text (`theme.text`).  
   - On fixed-color surfaces (e.g. a permanent white banner or dark toast), **never** use theme-adaptive text tokens (which flip in dark mode and turn invisible). Use fixed-contrast ink (`#0F172A` on fixed-light, `#FFFFFF` on fixed-dark).  
   - Every text color must be verified against its immediate parent container background in both light and dark modes.

3. **Core components first (The Essential 8 Primitives)**  
   Before building any real screen, create 8 reusable components that consume the theme:  
   `Card`, `ListItem`, `SectionHeader`, `ScreenHeader`, `Pill`, `Divider`, `EmptyState`, `IconCircle`.  
   All later screens must compose from these primitives. Never invent new styled Views or ad-hoc boxes for common patterns.

4. **The 60-30-10 Color Rule + Tone-on-Tone Accents**  
   - **60% Canvas/Background:** Neutral background that sets the tone.  
   - **30% Surfaces:** Clean cards, lists, and headers with subtle borders.  
   - **10% Brand Accent:** Exactly ONE primary brand color (`primary`).  
   - Pair every accent with a matching soft background token (`primarySoft`, `successSoft`, `dangerSoft`). Never put accent icons inside plain gray boxes.

5. **Strict spacing scale only**  
   Allowed values: `4 / 8 / 12 / 16 / 24 / 32 / 48`.  
   Prefer multiples of 8. Never use arbitrary values like 7, 13, 18, 22.

6. **Strict typography scale only**  
   Fixed sizes: `12 (caption) / 14 (small) / 16 (body/bold) / 20 (heading) / 24 (subtitle) / 28 (title) / 32 (display)`.  
   One font family (system or Inter). Bold for headings and emphasized values only.

7. **Strict radius scale only**  
   `6 (sm) / 10 (md) / 12 (card) / 16 (lg) / 20 (xl) / 999 (pill)`.  
   Consistent across cards, buttons, inputs, and chips.

8. **One dominant CTA per screen**  
   Every screen in the user journey must have **one clear primary action**.  
   Never present competing equal-weight primary buttons. Secondary actions use subtle borders or soft backgrounds; destructive actions use clear danger tokens.

9. **Native feel & touch targets**  
   - Proper SafeAreaView (use `react-native-safe-area-context`).  
   - Minimum touch target: **≥ 48×48px** for icon buttons; **≥ 56px height** for primary full-width CTAs.  
   - Clear pressed (`activeOpacity={0.7}` or native ripple), disabled, and loading states on every interactive element.  
   - Haptic feedback or subtle micro-transitions on completion.

10. **Reassuring asynchronous mid-states**  
    - For operations taking > 1 second, show determinate progress where possible (`File X of N` or percentage).  
    - Include reassurance copy ("Building your Sheet… keep app open") so users know the app is actively working.  
    - Never display an indefinite blank spinner with no context.

11. **Zero hardcoded colors in views**  
    - Outside of brand SVGs and third-party logos (Google, WhatsApp, etc.), zero hex strings (`#...`) or `rgba(...)` in component stylesheets. Everything reads from `useTheme()` / `theme`.

---

## Recommended free stack (2026)

- Styling: Plain `StyleSheet` + typed theme tokens **or** `NativeWind` (Tailwind for React Native)  
- Safe Areas: `react-native-safe-area-context`  
- Icons: `lucide-react-native` (or `@expo/vector-icons`)  
- Fonts: `@expo-google-fonts/inter` (or platform system font)  
- Animations / Gestures: `react-native-reanimated`  
- Haptics: `expo-haptics`  

---

## Universal Theme Template with Light + Dark Parity (copy into new app)

```ts
// src/constants/theme.ts
export const Colors = {
  light: {
    background: '#FFFFFF',
    surface: '#F8FAFC',
    surfaceSunken: '#F1F5F9',
    border: '#E2E8F0',
    borderStrong: '#CBD5E1',
    text: '#0F172A',
    textSecondary: '#475569',
    textMuted: '#94A3B8',
    primary: '#2563EB',        // change this one brand color
    primarySoft: '#EFF6FF',
    primaryText: '#FFFFFF',
    danger: '#EF4444',
    dangerSoft: '#FEF2F2',
    amber: '#F59E0B',
    amberSoft: '#FFFBEB',
    success: '#10B981',
    successSoft: '#ECFDF5',
    tabBar: '#FFFFFF',
    overlay: 'rgba(0, 0, 0, 0.4)',
  },
  dark: {
    background: '#0B100D',
    surface: '#141A16',
    surfaceSunken: '#1B241E',
    border: '#28362D',
    borderStrong: '#3A4E41',
    text: '#F1F5F9',
    textSecondary: '#94A3B8',
    textMuted: '#64748B',
    primary: '#5FC98D',        // matching dark accent
    primarySoft: '#162E20',
    primaryText: '#0B100D',
    danger: '#F87171',
    dangerSoft: '#2D1515',
    amber: '#FBBF24',
    amberSoft: '#2D2210',
    success: '#34D399',
    successSoft: '#132B20',
    tabBar: '#141A16',
    overlay: 'rgba(0, 0, 0, 0.7)',
  },
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const Radius = {
  sm: 6,
  md: 10,
  card: 12,
  lg: 16,
  xl: 20,
  pill: 999,
} as const;

export const Typography = {
  caption: { fontSize: 12, lineHeight: 16 },
  small: { fontSize: 14, lineHeight: 20 },
  body: { fontSize: 16, lineHeight: 24 },
  heading: { fontSize: 20, lineHeight: 28, fontWeight: '600' as const, letterSpacing: -0.3 },
  subtitle: { fontSize: 24, lineHeight: 32, fontWeight: '700' as const, letterSpacing: -0.4 },
  title: { fontSize: 28, lineHeight: 36, fontWeight: '700' as const, letterSpacing: -0.5 },
  display: { fontSize: 32, lineHeight: 40, fontWeight: '800' as const, letterSpacing: -0.6 },
} as const;
```

---

## The Essential 8 Core UI Components

Every new app should scaffold these 8 primitives under `src/components/ui/` before building any screens:

1. **`Card`**  
   Container with `padding`, `borderRadius: Radius.card`, and semantic tone variants (`surface`, `sunken`, `primary`, `danger`, `amber`, `success`).
2. **`ListItem`**  
   Row with optional left icon/avatar, title, subtitle, right accessory/badge, and chevron. Min touch height 48px.
3. **`SectionHeader`**  
   Consistent section title with optional right action button (e.g. "See all" or count pill).
4. **`ScreenHeader`**  
   Navigation bar with back button, screen title, and optional right action button.
5. **`Pill` / `Badge`**  
   Status pill with semantic tone, border, and small text.
6. **`Divider`**  
   1px hairline separator using `theme.border`.
7. **`EmptyState`**  
   Centered friendly icon inside `IconCircle`, clear headline, reassuring description, and a primary CTA button.
8. **`IconCircle`**  
   Circular container with soft tinted background (`primarySoft`, `successSoft`, etc.) to host icon glyphs cleanly.

---

## Zero-Guesswork UI Design: The 3-Step Reference Workflow

When building frontends, developers often get stuck on **decision fatigue**: *"Where does this button go? What layout works for this feature? How do I present this screen?"*

Never design from a blank canvas or guess from your head. This workflow is universal for **any app** you build in the future:

### 1. The 3 Trusted Free Reference Sources
Avoid concept art or Dribbble/Pinterest mockups (they ignore real mobile constraints). Use real production apps:

- **Refero.design:** High-resolution production web & mobile screens, searchable by exact interaction pattern (e.g. *Paywalls*, *Empty States*, *History*, *Onboarding*).
- **Screenlane / Appshot:** Free mobile app flows categorized by real user tasks.
- **Play Store / App Store (Direct & Free):** Search the top 2 apps in your niche and study their real screenshots or install them for 2 minutes to inspect the flow.

### 2. The 4-Box Mobile Screen Anatomy
Every mobile screen decomposes into 4 standard sections:

1. **Header (Top):** Screen title, navigation/back arrow, optional right utility (avatar, search, or settings).
2. **Core Card (Above the Fold):** The primary value proposition or live state (e.g., quota status, active job, balance).
3. **Content Body (Scrollable):** Grouped list items, recent activity, or configuration toggles (using `<Card>` and `<ListItem>`).
4. **Sticky Footer (Bottom):** Exactly ONE primary action CTA button (height ≥ 56px).

### 3. Deconstruct Real Screens into the 8 Primitives
When you find a reference screen, don't copy their CSS or colors. Deconstruct their layout into the Essential 8 Primitives:

| What you see in the reference app | What you use in your app |
| :--- | :--- |
| Top bar with back arrow and title | `<ScreenHeader title="..." />` |
| Grouped content box with subtle border | `<Card tone="surface"> ... </Card>` |
| Row with icon, title, date/status | `<ListItem title="..." subtitle="..." />` |
| Status badge or tag | `<Pill label="Ready" tone="success" />` |
| Full-width bottom action button | `<PrimaryButton label="..." />` (≥56px) |
| Nothing to show yet | `<EmptyState title="..." subtitle="..." />` |
| Circular icon action container | `<IconCircle icon={...} tone="primary" />` |
| Hairline section divider | `<Divider />` |

### 4. The "UX-First" Prompt Pattern (Before Any Code)
When unsure how to lay out a feature, ask the AI to design the structure before writing code:

```
I need to add [Feature Name].
Act as a Senior Mobile Product Designer. Do NOT write code yet.
1. Where does this belong (existing screen, new screen, or Bottom Sheet)?
2. Break down the visual hierarchy into: Header, Core Card, Body, and Bottom CTA.
3. What are the loading, empty, and success states?
4. Reference 1 popular app (e.g. Google Drive, PhonePe, Telegram) that uses this exact layout.
```

### 5. Universal Mental Model for Any Future App (Backend Developer's Guide)
This process applies to **every app you build in the future**, whether it is a utility tool, a fintech service, a media player, an AI app, or an internal tracker:

1. **Never guess the layout:** Backend developers think in data models, APIs, and SQL. Translating data models to screens is a mapping problem, not a creative guessing game.
2. **Classify your feature into the 4 Destination Types:**
   - **Core reason user opened the app?** → Belongs in the **Core Card** or **Sticky Footer CTA** on the Home screen.
   - **Secondary data or list of records?** → Belongs in a grouped `<Card>` with `<ListItem>` rows in the scrollable body.
   - **Configuration, filters, or confirmation?** → Belongs in a **Bottom Sheet** (slide-up modal), NOT a separate full screen.
   - **Account, settings, or billing?** → Belongs behind the profile avatar or settings button in the top `<ScreenHeader>`.
3. **Pick 1 Anchor Reference App:** Before writing UI code for *any* new app, identify 1 popular production app that solves a similar interaction model (e.g. Google Drive for document tools, Telegram for messaging/profiles, Spotify for media players, PhonePe/Wise for transactions).
4. **Scaffold the 8 Primitives on Day 1:** Because all future apps reuse the same 8 primitives (`Card`, `ListItem`, `ScreenHeader`, `Pill`, `Divider`, `EmptyState`, `IconCircle`, `Button`), you never write raw styled Views again.

---

## The Autonomous UI Protocol: Zero Design Overhead for Backend Developers

When developers build apps, their mental energy belongs on **architecture, business logic, APIs, and data models**—not tweaking paddings, picking hex codes, or worrying if a screen looks cheap.

This protocol instructs any AI agent working on the project to act as the **Autonomous Lead Designer**:

### 1. The Autonomous Ownership Contract
- **The developer provides:** Backend logic, data structures, and feature intent (e.g. *"Here is a function that returns an array of documents and their upload dates"*).
- **The AI autonomously delivers:** A complete, production-ready screen that looks like an award-winning app, requiring **zero design input** from the developer.
- **The AI never asks:** *"What color should this be?"*, *"Where should I put this button?"*, or *"How should we style this card?"*. The AI decides using this skill.

### 2. The Automatic Data-to-UI Mapping Engine
The AI maps backend concepts directly into UI primitives:

| Backend / Logic Concept | Automatic UI Representation |
| :--- | :--- |
| **Array of records** (`Item[]`) | Grouped `<Card>` containing `<ListItem>` rows, with subtle divider and a formatted count badge. |
| **Empty array** (`items.length === 0`) | `<EmptyState>` with a domain-appropriate icon inside `<IconCircle>`, clear reassuring copy, and a primary CTA. |
| **Async operation / API call** (`isLoading`) | Disabled CTA button with native loading spinner, determinate `<ProgressBar>` for batches, and reassurance copy ("Encrypting files..."). |
| **API Error / Exception** (`error`) | Inline error `<Card tone="danger">` with friendly human retry copy, never raw stack traces or redboxes. |
| **Form Inputs / Key-value filters** | Clean labeled input fields with `theme.border`, wrapped in a dismissible **Bottom Sheet**. |
| **Primary action / mutation trigger** | Exactly ONE sticky full-width `<PrimaryButton>` (≥56px) at the bottom with press feedback and haptic tick. |
| **Operation success / receipt** | Dedicated receipt band with status badge, detail summary card, and circular action buttons (`<IconCircle>`). |

### 3. Automatic Polish Applied to Every Screen
Whenever the AI builds or modifies a screen, it must automatically apply:
1. **Light & Dark mode parity:** Verified on both schemes; ink contrast checked so no text is ever invisible.
2. **Tactile feedback:** Every button has `activeOpacity: 0.7` (iOS) or `android_ripple` (Android) + haptic feedback (`expo-haptics`).
3. **SafeArea compliance:** Insets handled automatically for Android navigation bars and iOS dynamic islands.
4. **Tone-on-tone aesthetics:** Soft tinted backgrounds for all status badges and icon containers.

---

## Android vs iOS Platform Design Rules (Material vs Apple HIG)

While your design tokens and the Essential 8 Primitives remain unified across platforms, production apps must respect native ergonomics:

### 1. Android Native Ergonomics
- **Edge-to-Edge Navigation Bar Insets (Android 14/15+):** With 3-button or gesture bars, never let your bottom CTA clip under the system navigation bar. Always wrap views with `SafeAreaView` or add `paddingBottom: insets.bottom + Spacing.md` via `useSafeAreaInsets()`.
- **System Back Gesture & Hardware Back Button:** Never trap users in modal flows. Handle back gestures gracefully with `router.back()` or `BackHandler`. Pressing back must dismiss bottom sheets or return to the previous screen.
- **Touch Feedback:** Use `android_ripple` on `Pressable` for native Android feel (`android_ripple={{ color: 'rgba(0,0,0,0.06)' }}`) or subtle opacity dip (`activeOpacity: 0.7`).
- **Confirmation & Sheets:** Use native-feeling Bottom Sheets (slide up from bottom) rather than centered alert dialogs.

### 2. iOS Native Ergonomics (Apple HIG)
- **Safe Area Insets (Notch & Dynamic Island):** Respect top notch and Dynamic Island boundaries (`insets.top`) and bottom home indicator bar (`insets.bottom`).
- **Interactive Swipe-to-Back:** Respect native swipe-from-left edge gestures for stack navigation.
- **Haptic Feedback:** Pair meaningful user actions (successful conversion, primary button tap, toggle switch) with subtle haptic taps using `expo-haptics` (`Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)`).
- **Sheet Drag Handles:** Modals and bottom sheets should feature a subtle 4×36px pill drag handle at the top (`theme.border` or sunken color).

### 3. Cross-Platform Parity Without Code Sprawl
- **Single Source of Truth:** Do NOT write separate screens for iOS and Android. Use the same 8 primitives and theme tokens.
- **Targeted Enhancements Only:** Use `Platform.select()` strictly for touch ripple vs opacity, status bar styles, or keyboard behavior.

---

## App Type Presets (For Any Industry on the Planet)

Use these when starting a new app. Say "use the [Preset Name] preset" and apply the matching colors and feel while preserving all rules above.

### 1. Healthcare / Medical / Wellness
- **Feel:** Calm, trustworthy, low anxiety, reassuring
- **Primary:** Soft blue `#3B82F6` or teal `#0D9488`
- **Background:** Near-white `#F8FAFC` (Dark: `#0A101D`)
- **Surface:** Pure white `#FFFFFF` (Dark: `#111C2E`)
- **Text:** Dark slate `#0F172A` (Dark: `#F1F5F9`)
- **Extra:** Generous whitespace, rounded cards, avoid harsh red for non-critical warnings

### 2. Utility / Tools / Productivity
- **Feel:** Fast, high contrast, clean, no-nonsense
- **Primary:** Strong blue `#2563EB` or spreadsheet green `#107C41`
- **Background:** White `#FFFFFF` (Dark: `#0F1117`)
- **Surface:** `#F8FAFC` (Dark: `#181B22`)
- **Text:** `#0F172A` (Dark: `#F1F5F9`)
- **Extra:** Compact list items, big unambiguous CTA button, prominent quota/status cards

### 3. Finance / Banking / Fintech
- **Feel:** Secure, authoritative, refined, premium
- **Primary:** Deep emerald `#059669` or midnight navy `#1E3A8A`
- **Background:** `#F8FAFC` (Dark: `#0B0F19`)
- **Surface:** `#FFFFFF` (Dark: `#111827`)
- **Text:** High contrast `#0F172A` (Dark: `#F9FAFB`)
- **Success:** Clear green, **Danger:** Distinct red
- **Extra:** Subtle borders over shadows, explicit currency formatting, UPI/security trust badges

### 4. Social / Lifestyle / Consumer
- **Feel:** Friendly, lively, modern, tactile
- **Primary:** Warm violet `#7C3AED` or coral `#E11D48`
- **Background:** `#FAFAFA` (Dark: `#121214`)
- **Surface:** `#FFFFFF` (Dark: `#1C1C20`)
- **Extra:** Slightly larger radii (`Radius.lg`), generous card padding, avatar circles

### 5. Dark / Developer Tools / Cyber
- **Feel:** Focused, minimal, technical, sleek
- **Primary:** Indigo `#6366F1` or emerald `#10B981`
- **Background:** `#090A0F`
- **Surface:** `#12141D`
- **SurfaceSunken:** `#181B26`
- **Text:** `#F8FAFC`
- **Muted:** `#64748B`
- **Extra:** Monospace numbers for telemetry/stats, high border contrast

---

## The Master UI/UX Prompt: Giving Any AI Elite Design Powers

When asking an AI model to design or build any screen for any app, paste this master prompt:

```
Design and build the [ScreenName] screen.

Design Engine Rules (World-Class Quality):
1. Autonomous Ownership: Take full ownership of UI/UX. Do not ask me for design decisions.
2. Use ONLY tokens from src/constants/theme.ts and compose from src/components/ui/*.
3. Ban AI tells: No unstyled cards, no raw hex colors, no robotic placeholder copy.
4. Dual-theme parity: Verify both Light and Dark modes. Check Ink Contrast.
5. Visual Hierarchy:
   - Header with clear navigation and utility.
   - Core Card above the fold showing the primary state or value.
   - Scrollable body with grouped ListItems or cards.
   - Exactly ONE dominant primary CTA button (height >= 56px, activeOpacity=0.7).
6. Tactile feedback: Every pressable element must have touch feedback.
7. Asynchronous states: Show clear loading skeleton / determinate progress and a warm EmptyState.
8. Tone-on-tone accents: Pair icons with their matching soft tinted backgrounds (e.g. primarySoft for primary).
9. Native Ergonomics: Android back-gesture friendly, edge-to-edge insets handled, and iOS safe area padding.
```

---

## What "World-Class" Actually Looks Like

- **Consistent vertical rhythm:** Sections spaced by `Spacing.lg` (24px) or `Spacing.xl` (32px), elements within sections by `Spacing.sm` (8px) or `Spacing.md` (12px).
- **Clear visual hierarchy:** Big bold headline, subtle secondary label, one prominent CTA button.
- **Calm color palette:** One brand color + clean neutrals; no competing color noise.
- **Thoughtful empty states:** A welcoming icon circle, clear guidance, and a direct button to start.
- **Instant tactile feedback:** Every press has a visible response.
- **No clutter:** Breathing room around cards and text.

---

## When to update this guide

After any UI pass on a real phone:
- If a screen looks cheap or AI-generated, identify the broken constraint and add the generalized rule here.
- If dark mode produces invisible text, enforce the Ink Contrast Rule.
- If multiple screens recreate similar layouts, promote that layout into the 8 core UI components.
- Record any anti-pattern as a short lesson in `../testing/08-mistakes.md`.
