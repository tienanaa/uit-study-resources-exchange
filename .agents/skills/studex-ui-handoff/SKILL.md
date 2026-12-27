---
name: studex-ui-handoff
description: >-
  Use this skill when building or styling Studex UIT frontend screens, components,
  forms, filters, or responsive mobile views from the Figma design.
---

# Studex UIT — UI Implementation & Responsive Standards

## Visual Tokens
- **Font:** `Be Vietnam Pro` (with clean system sans-serif fallback)
- **Border Radius:** `8px`–`14px` via CSS custom properties (`--radius-md`, `--radius-lg`)
- **Icon Set:** Use a single consistent stroke icon library across the entire app.
- **No hardcoded magic hex colors:** Define and use semantic CSS variables in `frontend/src/styles/global.css` (`--brand-primary`, `--bg-surface`, `--text-main`, `--accent-green`, `--accent-amber`).

## Studex-Specific UI Rules
1. **Product Card (`BR-05`):** Show at most **2 key condition badges**; collapse remaining tags into a `+{n}` badge. Never show book edition/year on the listing card (detail page only).
2. **Dynamic Listing Form (`BR-02`):** Switching Category dynamically switches the condition sub-form (`BOOK`, `PRINTED_DOC`, `DEVICE`, or simplified `COMBO`). Selecting `FREE` locks price input to `0` and displays a `Free` badge.
3. **Detail Page Split:** Keep public Q&A (`Hỏi đáp công khai`) visually distinct from the private `Liên hệ / Chat riêng` CTA. For `EXCHANGE`-only listings, render two clear sections: *"Sách mình đang có"* and *"Sách muốn nhận đổi"*.
4. **Availability Grid (`BR-11`):** Support click/drag multi-slot selection; clearly differentiate *"Đã chọn X khung giờ"* vs *"Đã lưu"*; provide a *"Xem trước người mua sẽ thấy"* preview showing only green free slots (`FREE_PUBLIC`).

## Responsive & Accessibility Checklist
- Desktop `1280px` (sidebar filter + 3–4 col grid) must gracefully adapt to Mobile `390px` (filter chips + drawer/bottom sheet + single-column cards + touch targets `>= 44px`).
- Test long Vietnamese titles (2–3 lines with `line-clamp-2`) and varied image aspect ratios (`object-cover`).
- Every interactive component must style `default`, `hover`, `focus-visible`, `disabled`, and `error` states.
