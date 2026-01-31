# SafeCrypto — Design Specifications

## 1. Design System Overview

### Design Pillars
* **Calm authority**
* **Explainable risk**
* **Mobile-first clarity**
* **Low cognitive load**

### Design Style
* **Minimal**
* **Informational**
* **Neutral, non-alarmist**
* **No hype, no gamification**

---

## 2. Color Specifications

### Core Palette
| Purpose | Color | Hex | Tailwind Class (Approx) |
| :--- | :--- | :--- | :--- |
| **Primary background** | Off-white | `#F8FAFC` | `bg-slate-50` |
| **Primary text** | Charcoal | `#0F172A` | `text-slate-900` |
| **Secondary text** | Slate | `#475569` | `text-slate-600` |
| **Primary accent** | Teal | `#0D9488` | `text-teal-600` / `bg-teal-600` |

> **Rule:** Use accent color only for actions and highlights, not decoration.

### Risk Indicator Colors
| Risk Level | Color | Hex | Tailwind Class | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Low Risk** | Muted Green | `#16A34A` | `text-green-600` | Badge, icon |
| **Medium Risk** | Amber | `#D97706` | `text-amber-600` | Badge, warning |
| **High Risk** | Red | `#DC2626` | `text-red-600` | Badge, alert |

> **Rule:** Never use red as a background for full screens. Only badges or icons.

### UI Utility Colors
| Purpose | Hex | Tailwind Class |
| :--- | :--- | :--- |
| **Borders** | `#E2E8F0` | `border-slate-200` |
| **Card background** | `#FFFFFF` | `bg-white` |
| **Disabled elements** | `#CBD5E1` | `text-slate-300` / `bg-slate-300` |
| **Divider lines** | `#E5E7EB` | `border-slate-200` |

---

## 3. Typography Specifications

### Font Stack
* **Primary:** Inter
* **Fallback:** system-ui, sans-serif
* **Monospace (URLs):** JetBrains Mono (optional)

### Type Scale
| Element | Size | Weight | Line Height |
| :--- | :--- | :--- | :--- |
| **Page title** | 24–28px (`text-2xl`) | 600 (`font-semibold`) | 1.3 |
| **Section header** | 18–20px (`text-lg`) | 600 (`font-semibold`) | 1.4 |
| **Body text** | 14–16px (`text-sm` to `text-base`) | 400 (`font-normal`) | 1.6 |
| **Labels / Meta** | 12–13px (`text-xs`) | 500 (`font-medium`) | 1.4 |
| **Risk score** | 32–40px (`text-4xl`) | 700 (`font-bold`) | 1.2 |

### Rules
* Never use font weights below 400.
* Avoid **ALL CAPS** except for badges.

---

## 4. Spacing & Layout

### Spacing Scale (Tailwind-friendly)
| Token | Value | Tailwind Class |
| :--- | :--- | :--- |
| **xs** | 4px | `p-1` / `m-1` |
| **sm** | 8px | `p-2` / `m-2` |
| **md** | 16px | `p-4` / `m-4` |
| **lg** | 24px | `p-6` / `m-6` |
| **xl** | 32px | `p-8` / `m-8` |

> Use consistent spacing to signal hierarchy instead of