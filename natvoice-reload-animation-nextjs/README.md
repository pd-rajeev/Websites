# NatVoice 5-second reload animation

## Files

Copy:
- `components/NatVoiceReloadAnimation.tsx`
- `components/NatVoiceReloadAnimation.module.css`

Put your exact logo image at:
- `public/natvoice-logo.png`

## Use in Next.js

For an App Router layout, create a small client wrapper if your layout is a server component.

Example:

```tsx
import NatVoiceReloadAnimation from "@/components/NatVoiceReloadAnimation";

export default function Page() {
  return (
    <>
      <NatVoiceReloadAnimation duration={5000} />
      {/* Your existing website */}
    </>
  );
}
```

The component is intentionally dependency-free.

## Important

The animation is a page-load/reload overlay. In a normal Next.js SPA navigation it will not remount unless the component itself is remounted.

If you want it ONLY on the first browser load and NOT on client navigation, keep it mounted once in `app/layout.tsx`.

If you want it on every hard browser refresh, this same setup works because the document is recreated.

## Sequence

0–3.9 sec:
- animated NatVoice-style voice waveform

~3.9–4.35 sec:
- waveform contracts and disappears

~3.45–4.7 sec:
- exact logo reveals and settles

~4.0–4.7 sec:
- NatVoice branding + tagline + progress

4.55–5.0 sec:
- smooth fade out

## Change duration

```tsx
<NatVoiceReloadAnimation duration={5000} />
```

The CSS timing is designed around 5 seconds. For a substantially different duration, keep 5000ms or adjust the keyframe percentages.

## Change logo path

```tsx
<NatVoiceReloadAnimation logoSrc="/images/natvoice-logo.png" />
```
