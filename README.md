# Trend Cafe QR Menu

A mobile-friendly digital menu for Trend Cafe, built with React, TypeScript, and Vite. Customers can browse the menu, search dishes, filter by dietary preference or bestseller status, view item details, and share a table-specific QR code.

## Features

- Search across dish names and descriptions
- Filter by vegetarian items, bestselling items, or menu category
- Featured carousel for popular and recommended dishes
- Item spotlight with descriptions, choices, included sides, and prices
- Dietary indicators for vegetarian, egg, and non-vegetarian dishes
- Fixed table number from a `?table=` URL parameter
- Light and dark themes with the preference saved in local storage
- Admin QR generator for creating and printing table QR cards
- Responsive Tailwind CSS interface designed for phone menu browsing

## Menu Sections

The menu includes breakfast and pancakes, South Indian dishes, burgers and wraps, sandwiches, pizza, pasta, snacks, Maggi and momos, comfort bowls, wok and noodles, salads, and desserts.

Menu content is configured in [src/data/menuData.ts](src/data/menuData.ts), including:

- Cafe name and footer note
- Category names and subtitles
- Menu items and prices
- Vegetarian, egg, and non-vegetarian labels
- Availability and bestseller/recommended flags
- Variant pricing and selectable choices
- Category add-ons

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open the local URL printed by Vite.

### Production Build

```bash
npm run build
npm run preview
```

## Table QR Links

Add a table number to the menu URL:

```text
https://your-domain.example/?table=5
```

The selected table appears in the sticky header.

To open the QR card generator:

```text
https://your-domain.example/?admin=qr
```

The admin screen lets you choose the number of tables and print QR cards. Each card points to `/?table=<number>`.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Lucide React icons
- `qrcode.react`

## Project Structure

```text
src/
  App.tsx                  # Main menu UI, filtering, theme, and item details
  components/
    DietaryBadge.tsx       # Vegetarian, egg, and non-vegetarian badge
    FeaturedCarousel.tsx   # Popular and recommended item carousel
    QrGenerator.tsx        # Printable table QR card generator
  data/
    menuData.ts            # Cafe and menu configuration
  types/
    menu.ts                # Menu item, category, variant, and choice types
public/
  images/menu/             # Menu item images
```
