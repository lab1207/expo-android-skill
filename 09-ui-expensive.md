# 09 — Make UI Look Expensive (free, no paid tools)

Goal: AI-generated screens stop looking AI-generated. Every screen feels intentional, consistent, and premium.

This is process, not product. No app names. No feature lists.

## Non-negotiable rules (enforce in every prompt)

1. **Theme tokens only**  
   Create `src/theme.ts` (or `src/ui/theme.ts`) on day 1.  
   Never hardcode colors, spacing, font sizes, or radii in screens.  
   Always reference tokens.

2. **Core components first**  
   Before building any real screen, create 6–8 reusable components that consume the theme:  
   `Screen`, `Text`, `Button`, `Card`, `Input`, `ListItem`, `Divider`, `EmptyState`.  
   All later screens must compose from these. Never invent new styled Views for common patterns.

3. **One primary color + semantic colors**  
   Pick exactly one brand/primary color.  
   Everything else is semantic: `background`, `surface`, `text`, `muted`, `border`, `danger`, `success`.  
   No random accent colors per screen.

4. **Spacing scale only**  
   Allowed values: 4 / 8 / 12 / 16 / 24 / 32 / 48.  
   Prefer multiples of 8. Never use 7, 13, 18, 22, etc.

5. **Typography scale only**  
   Fixed sizes (example): 12 / 14 / 16 / 18 / 20 / 24 / 28 / 32.  
   One font family (Inter or system). Bold for headings only.

6. **Radius scale only**  
   6 / 10 / 12 / 16 / 999 (pill). Consistent across cards, buttons, inputs.

7. **No visual noise**  
   - Prefer subtle borders or hairline separators over heavy shadows.  
   - Avoid rainbow gradients, excessive icons, or decorative lines.  
   - Generous whitespace is a feature, not empty space.

8. **Native feel**  
   - Proper SafeAreaView (use `react-native-safe-area-context`).  
   - Touch targets ≥ 44px.  
   - Clear pressed / disabled / loading states on every interactive element.  
   - Bottom tabs or native-feeling navigation when appropriate.

## Recommended free stack (2026)

- Styling: NativeWind (Tailwind for React Native) **or** plain StyleSheet + tokens  
- Components: gluestack-ui **or** React Native Reusables **or** React Native Paper (if Material is acceptable)  
- Icons: lucide-react-native  
- Fonts: `@expo-google-fonts/inter` (or system)

Install example (NativeWind + gluestack path):
```bash
npx gluestack-ui init
# or
npx expo install nativewind
```

## Theme template (copy into new app)

```ts
// src/theme.ts
export const theme = {
  colors: {
    background: '#0F0F11',
    surface: '#18181B',
    surfaceElevated: '#27272A',
    primary: '#6366F1',        // change this one brand color
    primaryForeground: '#FFFFFF',
    text: '#FAFAFA',
    muted: '#A1A1AA',
    border: '#27272A',
    danger: '#EF4444',
    success: '#22C55E',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  radius: {
    sm: 6,
    md: 10,
    lg: 16,
    full: 999,
  },
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 28,
  },
} as const;
```

Light mode can be a second object or CSS variables if using NativeWind.

## App Type Presets

Use these when starting a new app. Say “use the Healthcare preset” (or whichever fits) and the AI must apply the matching colors + feel while still following all the strict rules above.

### 1. Healthcare / Medical / Wellness
- Feel: calm, trustworthy, clean, low anxiety
- Primary: soft blue `#3B82F6` or teal `#0D9488`
- Background: near-white `#F8FAFC` or very soft gray
- Surface: pure white `#FFFFFF`
- Text: dark slate `#0F172A`
- Muted: `#64748B`
- Extra: generous whitespace, soft cards, avoid pure red for non-critical actions

### 2. Utility / Tools / Productivity
- Feel: clear, efficient, high contrast, no-nonsense
- Primary: strong blue `#2563EB` or indigo `#4F46E5`
- Background: pure white or light gray `#F1F5F9`
- Surface: white
- Text: near-black `#0F172A`
- Muted: `#64748B`
- Extra: tighter spacing is okay, strong hierarchy, clear primary actions

### 3. Finance / Banking / Fintech
- Feel: premium, serious, trustworthy, slightly luxurious
- Primary: deep green `#059669` or navy `#1E3A8A`
- Background: dark `#0F172A` or clean white
- Surface: elevated dark or soft gray
- Text: high contrast
- Success: clear green, Danger: clear red
- Extra: refined spacing, subtle borders, avoid playful colors

### 4. Social / Lifestyle / Consumer
- Feel: modern, friendly, slightly expressive but still disciplined
- Primary: vibrant but not neon (example `#8B5CF6` or `#EC4899`)
- Background: soft dark or soft light
- Surface: slightly elevated
- Extra: can use slightly larger radius, still stick to the scale

### 5. Dark / Minimal / Developer tools
- Feel: focused, modern, low distraction
- Primary: indigo `#6366F1` or cyan `#06B6D4`
- Background: `#0F0F11`
- Surface: `#18181B`
- Text: `#FAFAFA`
- Muted: `#A1A1AA`
- Extra: this is the default template above

### How to apply a preset

In the first prompt of a new app (or when changing direction):

```
Use the [Healthcare / Utility / Finance / Social / Dark Minimal] preset from 09-ui-expensive.md.
Update src/theme.ts to match the preset colors.
Keep all other rules (spacing scale, core components, no hardcoded values) strict.
```

You can still override the single primary color if needed. Never invent extra accent colors outside the semantic set.

## Prompt pattern (use every time)

When asking the AI to build or change a screen:

```
Build the [ScreenName] screen.

Rules (strict):
- Use only tokens from src/theme.ts
- Compose only from existing components in src/components/ui/*
- Never hardcode colors, padding, margin, fontSize, or borderRadius
- Follow the spacing/radius/typography scales exactly
- Make it clean, modern, native-feeling, and expensive-looking
- Proper safe area, loading, empty, and error states
```

If using a preset:
```
Use the [Preset Name] preset. Still follow all strict rules above.
```

## Good vs Risky change requests

How you ask for changes decides whether the UI stays pretty or starts looking random again.

### Good requests (keeps quality)
These stay inside the system:

- “Make the primary button larger and add more padding using the theme spacing”
- “Change the primary color to a soft medical blue and update the theme”
- “Add an empty state using the EmptyState component”
- “Make the list items more compact but still use the spacing scale”
- “Increase vertical spacing between sections using theme.spacing.lg”
- “Switch to the Healthcare preset and keep everything else the same”

### Risky requests (can break the look)
These push the AI to invent new styles:

- “Make it look more creative / fancy / unique”
- “Add some gradients and nice shadows everywhere”
- “Just redesign this screen however you want”
- “Make it pop more” / “make it cooler”
- “Try a completely different style on this screen only”

### When you must make a risky-sounding change
Always append this sentence:

```
Still follow 09-ui-expensive.md strictly. Use only theme tokens and existing components. Do not invent new colors, spacing values, or one-off styles.
```

## Real limitations (be honest)

This skill strongly improves consistency, but it is not magic:

- If core components are never created, the AI will invent new styles again.
- If you keep overriding the theme with one-off values, consistency dies.
- Very unique or highly branded designs still need human taste and review.
- Different app categories work well with presets, but final polish still needs a real-device check.
- The skill reduces the “AI look” a lot — it does not guarantee every screen is perfect without review.

Always test on the real phone (using the rest of this skill’s USB + logging loop).

## What “expensive” actually looks like

- Consistent vertical rhythm  
- Clear visual hierarchy (size + weight + color)  
- Calm color palette (1 primary + neutrals)  
- Good empty states (not just blank screens)  
- Subtle feedback on press  
- No clutter  
- Feels like it belongs on a high-end phone

## When to update this guide

After any UI that still looks AI-generated or cheap:
- Add the missing rule here (generalized)
- Promote repeated pain into the theme or core components
- Add a short lesson to `08-mistakes.md` section if useful

Keep this file free of app-specific names or features.
