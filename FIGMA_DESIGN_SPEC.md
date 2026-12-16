# SHAMS — Solar Energy Home Page
## Figma Design Specification

Based on: `D:\final\Image\Home_Page.png.jpg` and existing `shamsi-platform` codebase

---

## 1. Design Tokens

### Colors (from `globals.css` + `tailwind.config.ts`)

| Token | HSL | Hex (approx.) | Usage |
|-------|-----|---------------|-------|
| `--background` | 0 0% 100% | `#FFFFFF` | Page background |
| `--foreground` | 20 14.3% 4.1% | `#1A130E` | Primary text, headings |
| `--primary` | 48 96% 53% | `#F59E0B` | Primary buttons, accents |
| `--primary-foreground` | 20 14.3% 4.1% | `#1A130E` | Text on primary |
| `--secondary` | 60 4.8% 95.9% | `#F7F5F0` | Secondary backgrounds |
| `--muted-foreground` | 25 5.3% 44.7% | `#6B5B4E` | Secondary text |
| `--border` | 20 5.9% 90% | `#E5DCCF` | Borders, dividers |
| `--ring` | 48 96% 53% | `#F59E0B` | Focus rings |

### Solar Color Scale (Tailwind)
- solar-50: `#fdfbf7`
- solar-100: `#fef3c7`
- solar-400: `#facc15`
- solar-500: `#eab308`
- solar-600: `#ca8a04`
- solar-900: `#713f12`

### Typography
- **Arabic font**: `var(--font-arabic)` (RTL)
- **Latin font**: `var(--font-sans)` / Inter
- **Direction**: RTL (right-to-left)

### Border Radius
- Default: `0.5rem` (8px)
- Cards: `8px` rounded

---

## 2. Layout Structure

### Page Container
- Max-width: `1400px` (2xl container)
- Padding: `2rem` on sides
- Background: White / `#FFFFFF`
- Direction: RTL

---

## 3. Section-by-Section Specification

### Section A — Navbar (Sticky, top-0)

**Container**: `max-w-7xl mx-auto px-4`, height `h-16` (64px)
**Background**: White with bottom border `border-b border-solar-200`

**Left side (RTL start)**:
- Logo: `☀️` sun icon + text "شَمْسِي" (text-xl, font-bold, text-solar-900)
- "ابدأ الآن" button: Orange background (primary), white text, rounded

**Center (nav links, RTL)**:
- الرئيسية (Home)
- حاسبة الأحمال (Load Calculator)
- سوق العروض (Marketplace)
- المختبر الافتراضي (VR Lab)

**Right side (RTL end)**:
- "تسجيل الدخول" (Login) — text link, text-solar-600, hover bg-solar-50
- "إنشاء حساب" (Create Account) — primary button variant

**Language toggle**: "EN" text between left and center

---

### Section B — Hero Section

**Background**: Large image of a modern house with solar panels, palm trees, desert landscape
**Overlay**: Light cream/beige overlay for text readability

**Left side (image area)**:
- House photo with solar panels on roof
- Overlay card (glassmorphism, semi-transparent white):
  - Title: "حصة الطاقة الكدحة" (Solar energy share)
  - Stat 1: "الإشعاع الشمسي" — 14.2 KW
  - Stat 2: "الطاقة الشمسية" — 68%
  - Stat 3: "الطاقة الشمسية" — 24,500 KWh
  - Small house icon with solar panel
  - Line chart graph (orange/green curves)

**Right side (content area)**:
- Badge: "منظفة طاقة المستهلك والطرود الفاتحى" (Consumer energy and tariff cleanup)
- Main heading (Arabic, large, bold): "طاقة ت'éclaientك" / similar
- Subtitle (Arabic): "مغزى،.',.', إبتقائات، وال المنصت الماضي لي.."
- Two buttons:
  1. "اكتشف العاصمة" — Outline button (white bg, border, text-solar-700)
  2. "احصل مبادرات العاصمة" — Filled orange button with arrow icon (→)
- Trust badge: "أكثر من 12,000 منزل مصر..." with checkmark icon

---

### Section C — Features / Guarantee Section

**Heading**: "ضماننا واهتمامنا المتبادل" (Our Guarantee and Mutual Care)
**Subtitle**: "دول دائرة تكنية معزز وستقillas المدنى" (Arabic subtitle)

**Three cards (RTL order: right to left)**:

**Card 1 (Right)**:
- Title: "تقدير استهلاك الكهرباء وانخفاض فواتير الطاقة"
- Content: House icon with solar panel, gauge meters, energy metrics
- Visual: Circuit/schematic style illustration

**Card 2 (Center)**:
- Title: "طلب ومقترحات عرض أسعار الفنيين المحليين"
- Content: User rating cards with 4.9★ stars, profile avatars
- Visual: Three user cards with star ratings

**Card 3 (Left)**:
- Title: "تركيب ألواح الطاقة الشمسية وتجديدها على طول..." 
- Content: VR headset, solar panel on roof, installation images
- Visual: VR/AR interface with solar panel installation scenes

**Card styling**:
- White background, rounded-xl (12px), border border-solar-100, shadow-sm
- Padding: p-6
- Images/graphics inside each card

---

## 4. Component Specifications

### Buttons
**Primary (filled)**:
- Background: `#eab308` (solar-500)
- Text: White
- Padding: `px-6 py-3`
- Border-radius: `8px`
- Font: font-semibold
- Hover: `#ca8a04` (solar-600)

**Outline**:
- Background: White
- Border: `border border-solar-300`
- Text: `text-solar-700`
- Padding: `px-6 py-3`
- Border-radius: `8px`
- Hover: `bg-solar-100`

**Text/ Ghost**:
- Background: Transparent
- Text: `text-solar-600`
- Padding: `px-4 py-2`
- Border-radius: `8px`
- Hover: `bg-solar-50`

---

## 5. How to Build in Figma

1. **Create frames**: Desktop frame (1440×1024 or similar)
2. **Set layout grid**: 12-column container, max-width 1400px
3. **Use RTL text alignment** for all Arabic text
4. **Create color styles** from the design tokens above
5. **Create text styles** for headings, body, captions
6. **Build components**: Navbar, Button (primary/outline/ghost), Card, Stat card
7. **Import hero image**: Use the house with solar panels from the attached image
8. **Create auto-layout frames** for responsive behavior

---

## 6. Next Steps

Please share your Figma file key (from the URL: `figma.com/design/FILE_KEY/...`), and I will build the complete design directly in your Figma file using the MCP tools.