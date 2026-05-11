# Selfini — Prototype

Static HTML prototype of **Selfini**, a Moroccan mobile marketplace where women buy, sell, swap and rent clothing.

> Tagline: _La mode entre femmes._

This is a clickable multi-page mock of the MVP described in `Selfini Full Spec EN.docx` — pure HTML/CSS with a touch of vanilla JS, no database, no backend.

## Pages

| Screen | File |
|---|---|
| Splash | [splash.html](splash.html) |
| Onboarding 1 / 2 / 3 | [onboarding.html](onboarding.html) · [onboarding-2.html](onboarding-2.html) · [onboarding-3.html](onboarding-3.html) |
| Sign up | [signup.html](signup.html) |
| OTP verification | [otp.html](otp.html) |
| Complete profile | [complete-profile.html](complete-profile.html) |
| Subscription paywall | [subscription.html](subscription.html) |
| Home feed | [index.html](index.html) |
| Listing detail | [listing.html](listing.html) |
| Post a listing | [post.html](post.html) |
| Messages / chat list | [messages.html](messages.html) |
| Chat thread | [chat.html](chat.html) |
| Profile | [profile.html](profile.html) |
| Notifications | [notifications.html](notifications.html) |
| Checkout (CMI) | [payment.html](payment.html) |
| Order confirmed | [payment-success.html](payment-success.html) |
| Admin panel (web) | [admin.html](admin.html) |

## Brand kit

- **Terracotta** `#B85042` — buttons, CTAs
- **Dark** `#1C1410` — body text, headers
- **Gold** `#D4A853` — prices, badges
- **Cream** `#FAF8F4` — background
- **Light** `#FDF6F3` — cards & inputs
- **Type:** Poppins (FR/EN) · Noto Sans Arabic (AR)

## Run locally

Just open `index.html` in a browser — no build step. The phone-frame layout simulates iOS/Android on desktop and goes full-screen on mobile.

```
python -m http.server 8000
# then visit http://localhost:8000
```

## Notes

- All data is mocked; images are loaded from Unsplash.
- Chat input is wired with JS — type & send to see your own bubble.
- This is a **design prototype**, not the production app. The full app per the spec uses React Native + Node.js + PostgreSQL + CMI + Socket.io.

---
© Selfini · contact@selfini.ma
