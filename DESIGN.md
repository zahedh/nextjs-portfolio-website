---
name: Zahed Heidari portfolio
description: A warm, typographic portfolio where one amber accent marks what matters.
---

# Design System: Zahed Heidari portfolio

## Overview

A personal site for people deciding whether to work with me: hiring managers, clients and other engineers. It should feel warm, confident and precise, and never like a template.

Three ideas make it recognisable:

- **One accent.** Amber marks what matters, on warm neutrals that stay out of its way.
- **Each section has its own device.** A year rail for experience, a venue timeline for speaking, a contribution calendar drawn from real data. They don't share one repeated card.
- **One built centrepiece.** The hero carries a 3D rocket the visitor can launch. Photographs belong in the About section.

### Key files

- **Theme** - `@src/styles/theme.css`
- **Shared component styles** - `@src/styles/components.css`
- **Page and section layout** - `@src/styles/utilities.css`
- **Section shell** - `@src/components/ui/sections/Section.tsx`
- **Copy** - `@src/language/english.ts`

## Colors

- **Character** - warm paper and ink rather than pure white and black. The amber leans gold, never orange or olive.
- **Accent** - for emphasis and brand only: the primary action, the selected or current item, key links, the wordmark, skill tiles and contribution data. If everything on a screen is amber, nothing is.
- **Never a category** - colour doesn't say whether a project is web, mobile or AI. An icon does.
- **Roles first** - use the semantic roles for text, surfaces and lines. Reach for a step on the scale only when no role fits.
- **Light and dark** - both are designed, at every width. Dark is the default. Its amber scale runs the other way, so the lowest step is the brightest: check a fill in both themes before using it.

## Typography

- **Bricolage Grotesque** - the display face, for the headline, section and page headings, the wordmark and large figures. It carries the personality.
- **Inter** - the sturdy one, for card titles, sub-headings and button labels.
- **IBM Plex Sans** - running text.
- **IBM Plex Mono** - the quiet register: dates, labels, navigation, metadata and the least important controls. A main action is never set in mono.
- **Sizes are fixed** - type changes size only at a breakpoint and never scales with the window.
- **Measure** - prose keeps a readable line length, even when its column is wider.

## Layout

- **One page width** - the header, every section and the footer share one maximum width and one gutter.
- **Sections** - each opens and closes by the same distance, and its heading sits a fixed distance above its content.
- **Bands** - a slightly deeper background marks a section with no heading of its own. A section with a heading stays on the page background, because the heading already marks the start.
- **Breakpoints** - a breakpoint is for rearranging, and everything that changes at one width changes together. Between breakpoints, the hero's type and rocket hold still.
- **Height comes from content** - the hero is never stretched to fill the window.
- **Nothing jumps** - loading, filtering and copying keep the space they need, so the page around them doesn't move.
- **No sideways scrolling** - only the contribution calendar may scroll sideways, inside its own container.

## Elevation & Depth

- **Tone first** - a raised surface is a step away from the page colour.
- **Shadows** - light at rest. A clickable card lifts and gains a stronger shadow on hover.
- **Rules and borders** - thin and neutral, used to separate groups rather than to box everything in.

## Shapes

- **Pills** - buttons, filters and labels.
- **Small rounded corners** - project and talk cards share one corner, well short of a pill so the two shapes stay distinct. Experience cards are square, with a coloured left edge.
- **Circles** - skill tiles, contribution days, timeline dots and icon-only controls.

## Motion

- **What moves** - the rocket and the soft orbs behind the hero, hover and press feedback, details opening, and content settling in after a filter or a change of project.
- **What doesn't** - sections don't animate in on scroll, going back from a project shows the cards already in place, and text never waits for an animation to be readable.
- **Timing** - feedback is quick. Opening a role and revealing more projects share one slower pace, so they read as the same gesture.
- **Continuity** - a project card's title travels to become the heading of its page.
- **Reduced motion** - drifting stops, and movement becomes a short fade or an instant change. The rocket still responds, without flying. The photo carousel starts paused, with play available.

## Voice & Content Strategy

- **Tone** - direct, first person and specific. No hype, and no claim without something behind it.
- **Section headings** - conversational, like "Where I've Worked".
- **Buttons** - say what happens: "See the work", "Download CV".
- **Loading** - the contribution calendar holds its shape while it waits.
- **Empty** - one short sentence, like "Nothing to show here yet."
- **Error** - what couldn't load, then what to do next.

## Components

- **Primary button** - a solid amber pill with dark text. One leads in any group of actions.
- **Outline button** - the second action beside a primary: a neutral border, no fill, and a tint on hover that works on any background.
- **Toggles** - filters and year buttons. Idle has a neutral border and no fill. Selected is solid amber. Hover changes the background, and is never mistaken for selected.
- **Icons in buttons** - a leading icon says what the control is. A trailing icon says where it takes you.
- **Project cards** - one feature card with a cover, beside compact cards of equal height. The whole card is clickable.
- **Covers** - one warm gradient for every project and talk, whatever its category.
- **Skill tiles** - amber circles grouped under a label, with the name on hover. They don't link anywhere.
- **Experience** - a year column beside each role. An amber dot and edge mark the current one.
- **Speaking** - one card per talk, with its venues on a timeline. An upcoming venue has a hollow dot and a dashed line leading to it.
- **Contribution calendar** - more activity is always more prominent, in both themes. It needs its month labels and its Less to More key.
- **Navigation** - the current section keeps the normal text colour and gains an amber marker: an underline on desktop, a bar in the phone menu.
- **Focus** - every control shows a visible ring for keyboard users.

## Do's and Don'ts

- Do keep text contrast at WCAG AA or better. The light theme's wordmark and menu icon are the one accepted exception, kept for the brand colour.
- Do check every change in both themes, on a phone, a tablet and a desktop.
- Do keep touch targets at least 44px on a phone.
- Don't fade a control to show it isn't selected. It reads as disabled.
- Don't put two amber buttons side by side.
- Don't use a client's logo or a photograph of me as a project cover.
- Don't add a new colour to tell categories apart.
