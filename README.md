# Lumora Wrapper Component

The shared app shell for Lumora apps (Centra, Nexa, Xpdite, Polymer): a full-height sidebar with the brand, **Ask Nexa**, your global search, navigation and the signed-in user; a padded content area; the Nexa chat panel pinned to the right; and a session gate that redirects to login when no tokens are stored.

```
┌──────────────┬──────────────────────────┬──────────────────┐
│ ▭  CENTRA // │                          │ Nexa chat        │
│ [Ask Nexa ⌘J]│                          │ pinned right,    │
│ [Search… ⌘K] │   Deals                  │ over the page    │
│              │                          │                  │
│ ☆ My Pins    │   your page (children)   │ (content keeps   │
│ ▦ Dashboard  │   18px padding,          │ its width)       │
│ ▣ Deals      │   configurable           │                  │
│ ⚇ CRM      › │                          │                  │
│              │                          │                  │
│ ☊ Help     + │                          │                  │
├──────────────┤                          │                  │
│  (GP) Gabriel│                          │                  │
│ ◔ 26         │                          │                  │
└──────────────┴──────────────────────────┴──────────────────┘
```

There is no header on desktop. On phones, a slim top bar shows the brand and a bottom bar puts Menu, your pinned pages, Nexa, Search and the user one tap away, with notifications at the top right ([Mobile](#7-mobile)).

- [Installation](#installation)
- [Quick start](#quick-start) — the minimum to render
- [Integrating into your app](#integrating-into-your-app) — a complete Next.js setup, section by section
- [Props checklist](#props-checklist) — what to pass, at a glance
- [Props reference](#props-reference)
- [Session and tokens](#session-and-tokens)
- [Migrating from the header version](#migrating-from-the-header-version)
- [Development](#development)

## Installation

The package installs straight from GitHub (the built `dist/` folder is committed for this reason).

```bash
npm install https://github.com/Volenday/lumora-wrapper-component.git
# a branch, commit or tag
npm install https://github.com/Volenday/lumora-wrapper-component.git#v2.0.0
```

For the private repo, add a GitHub token with the `repo` scope to `~/.npmrc`:

```bash
npm config set //npm.pkg.github.com/:_authToken YOUR_TOKEN_HERE
```

Peer dependencies: `react`, `react-dom`, `axios`. The shell is built with Tailwind CSS v4 and Radix (shadcn/ui-style components) and brings `radix-ui`, `lucide-react`, `class-variance-authority`, `clsx` and `tailwind-merge` as its own dependencies. It no longer needs MUI or Emotion.

### The stylesheet

The shell ships its own compiled stylesheet. Import it once, at the root of the app (before your own CSS):

```js
// app/layout.jsx (Next.js) or main.jsx
import '@lumora/lumora-wrapper-component/styles.css';
```

- It works with or without Tailwind in the host. Every class is prefixed (`lw:flex`) and so is every theme variable (`--lw-spacing`), so it never redefines the host's own Tailwind classes, breakpoints or fonts.
- It has **no preflight / global reset**: your app owns its resets. The few the shell's own markup needs are scoped to the shell's elements and stop at your page (`<main>`), the chat panel, the updates drawer and the search slot.
- Colours come from the same CSS variables as Nexa's `globals.css` / `ui-theme.css` (`--bg-surface`, `--bg-page`, `--text-primary`, `--text-muted`, `--border-color`, `--hover-wash`, `--ui-primary`, `--ui-ring`, `--ui-tooltip-bg`, `--shadow-float`…). Define them and the shell follows them; leave them out and it falls back to Nexa's light and dark values.
- Dark mode follows `html[data-color-scheme="dark"]` (Nexa's switch) or the `theme` prop. Set both from the same state.
- The utilities are not in a cascade layer (as MUI's styles were not), so a host's global CSS cannot cancel them. To override the shell from outside, use the `style` / `*Styles` props.

### Upgrading from 1.x

2.0.0 drops MUI and Emotion (breaking):

1. Import `@lumora/lumora-wrapper-component/styles.css` once (above).
2. LumoraWrapper no longer wraps your page in its own MUI `ThemeProvider` (spacing 8, Inter, Lumora palette) or renders `CssBaseline`. If your pages relied on that theme, provide it yourself (`createTheme(getDesignTokens(mode))`) or, better, style them without MUI.
3. `style`, `sidebarStyles`, `contentStyles` and FullBleedSection's `sx` are plain CSS properties now. A flat object (`{ backgroundColor: 'green' }`) keeps working; MUI-only parts (theme callbacks, nested selectors such as `'& .MuiDrawer-paper'`, spacing shorthands like `p: 2`, breakpoint objects) are ignored. Use the new `className` / `sidebarClassName` / `contentClassName` / FullBleedSection `className` for the rest.
4. The DOM no longer carries `Mui*` classes; tests should query by role, label or the `data-*` attributes (`data-slot="rail-drawer"`, `data-slot="sheet-content"` with `data-side`, `data-slot="badge"`…).

The default logo is loaded from `/lumora-logo.svg`: copy `dist/lumora-logo.svg` into your app's `public/` folder, or pass your own `logo`.

## Quick start

Four props are required; everything else has a default.

```jsx
'use client';

import { LumoraWrapper } from '@lumora/lumora-wrapper-component';

export default function AppShell({ children }) {
	return (
		<LumoraWrapper
			apiBaseUrl='https://dev.api.lumora.capital' // required
			redirectToLogin={redirectToLogin} // required, keep it stable
			onLogout={handleLogout} // required
			sidebarVariant='panel' // collapsible sidebar + the account menu
			appName='CENTRA'
			sidebarLinks={links}
		>
			{children}
		</LumoraWrapper>
	);
}
```

> The wrapper reads `localStorage` and `window`, so in Next.js it must live in a client component (`'use client'`).

## Integrating into your app

This is the full Centra setup, in the order the sidebar renders. Copy what you need.

### 1. The shell component

```jsx
// app/(app)/AppShell.jsx
'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useCallback } from 'react';
import {
	LumoraWrapper,
	clearAuthTokens
} from '@lumora/lumora-wrapper-component';
import GlobalSearch from '@/components/GlobalSearch';
import NexaChat from '@/components/NexaChat';
import NotificationsPanel from '@/components/NotificationsPanel';
import { mainLinks, secondaryLinks } from './navigation';
import { useNexaStore } from '@/stores/nexa';
import { useSessionStore } from '@/stores/session';
import { useThemeStore } from '@/stores/theme';
import {
	centraColors,
	fullBleedRoutes,
	settingsSections,
	userMenuItems
} from './shellConfig';

// A module-level hook, so it is called the same way on every render
const useChatSidebar = () => ({ isOpen: useNexaStore(s => s.isOpen) });

export default function AppShell({ children }) {
	const router = useRouter();
	const pathname = usePathname();
	const user = useSessionStore(s => s.user);
	const setUser = useSessionStore(s => s.setUser);
	const { mode, toggle } = useThemeStore();
	const nexa = useNexaStore();
	const unread = useNotificationCount();

	// Must be stable: the session check re-runs when this changes
	const redirectToLogin = useCallback(
		() => router.replace('/login'),
		[router]
	);

	const handleLogout = async () => {
		await api.post('/auth/logout');
		clearAuthTokens();
		router.replace('/login');
	};

	return (
		<LumoraWrapper
			// Session
			apiBaseUrl={process.env.NEXT_PUBLIC_API_BASE_URL}
			redirectToLogin={redirectToLogin}
			onLogout={handleLogout}
			onVerify={setUser} // the stored user, once, after the session check
			// Layout
			sidebarVariant='panel' // collapsible sidebar + the account menu
			sidebarLinks={mainLinks}
			secondarySidebarLinks={secondaryLinks}
			activePath={pathname}
			onLinkClick={path => router.push(path)}
			contentPadding={fullBleedRoutes.includes(pathname) ? 0 : undefined}
			// Sidebar top
			appName='CENTRA'
			onBrandClick={() => router.push('/dashboard')}
			searchComponent={<GlobalSearch />}
			// Nexa
			showAssistant
			onAssistantClick={nexa.toggle}
			assistantActive={nexa.isOpen}
			assistantBusy={nexa.isStreaming}
			GlobalChatSidebar={NexaChat}
			useChatSidebar={useChatSidebar}
			onChatClose={nexa.close}
			// Sidebar bottom
			userName={user?.name}
			userRole={user?.role}
			userAvatar={user?.profilePicture}
			notificationCount={unread}
			NotificationSidebarContent={NotificationsPanel}
			userMenuItems={userMenuItems(router)}
			onSettingsClick={() => router.push('/settings/profile')}
			showThemeToggler
			theme={mode}
			onThemeToggle={toggle}
			// Account menu (panel variant): profile link on the header
			// and settings card
			userEmail={user?.email}
			onProfileClick={() => router.push('/profile')}
			settingsSections={settingsSections(router)}
			// Look
			{...(mode === 'light' ? centraColors : {})}
		>
			{children}
		</LumoraWrapper>
	);
}
```

### 2. Navigation links

`icon` is required on top-level links. A link with `subitems` is a group (it expands; `path` optional). A sub-item with its own `subitems` is a section, giving a third level.

Icons are any React node; the shell sizes `svg` icons itself (24px). The examples use `lucide-react`.

```jsx
// app/(app)/navigation.jsx
import {
	StarIcon as StarBorderRounded,
	ChartColumnIcon as InsertChartOutlined,
	LandmarkIcon as AccountBalanceOutlined,
	UsersIcon as PeopleOutline,
	HeadsetIcon as HeadsetMicOutlined
} from 'lucide-react';

export const mainLinks = [
	{ text: 'My Pins', path: '/pins', icon: <StarBorderRounded /> },
	{ text: 'Dashboard', path: '/dashboard', icon: <InsertChartOutlined /> },
	{ text: 'Deals', path: '/deals', icon: <AccountBalanceOutlined /> },
	{
		text: 'CRM',
		icon: <PeopleOutline />,
		subitems: [
			{ text: 'People', path: '/crm/people' },
			{ text: 'Companies', path: '/crm/companies' },
			{
				text: 'Marketing', // a section: third level
				subitems: [
					{ text: 'Campaigns', path: '/crm/marketing/campaigns' }
				]
			}
		]
	}
];

// Pinned to the bottom, above the user
export const secondaryLinks = [
	{ text: 'Help & support', path: '/help', icon: <HeadsetMicOutlined /> }
];
```

`activePath` highlights the matching link and opens every group above it. `onLinkClick(path)` fires for any page link; the wrapper never navigates by itself.

A link without `subitems` can carry an **`action`**: a small button at the end of its row that runs something next to the page instead of opening it. Clicking the row still navigates; clicking the button only runs `onClick`.

```
│ ☊ Help & support     [+] │   row → /help (past requests)   + → your request popup
```

```jsx
{
	text: 'Help & support',
	path: '/help',
	icon: <HeadsetMicOutlined />,
	action: { label: 'New request', icon: <AddRounded />, onClick: openRequestDialog }
}
```

The button shows in the expanded sidebar and in the mobile Menu sheet (which closes so your popup appears over the page). The collapsed and narrow rails have no room for it, so also offer the action somewhere always reachable, such as the user menu ([example](#support-requests)).

A link can also carry a **`subtitle`**: a second, lighter line under `text` in the `collapsible` / `panel` sidebar and the mobile Menu sheet, e.g. the role beneath a person's name. The collapsed rail puts it in the icon's tooltip (`Liam · Legal & Compliance`). A two-line row gives its icon 48px, room for a 36px avatar.

```tsx
{ text: 'Liam', subtitle: 'Legal & Compliance', path: '#switch-agent', icon: <img src={liam} alt='' className='size-9 rounded-full' /> }
```

### 3. Global search

Pass your own component as `searchComponent`; the wrapper only places it.

- Expanded sidebar: rendered full width under Ask Nexa. A height of 44px matches the Ask Nexa button.
- Collapsed sidebar: shown as a search icon; clicking it opens the sidebar and **focuses the first `input` / `textarea` inside your component**. The sidebar stays open until focus or a click lands outside it, or Escape.
- `rail` / `rail-labeled` variants: the icon opens your component in a popover beside the rail.
- Mobile: at the top of the drawer.

To show the same shortcut hint as Ask Nexa, use the exported `Kbd`:

```jsx
import { Kbd } from '@lumora/lumora-wrapper-component';

<TextField
	fullWidth
	placeholder='Search deals, companies, people...'
	slotProps={{
		input: { endAdornment: <Kbd keys={['⌘', 'K']} /> }
	}}
/>;
```

Your component handles its own ⌘K shortcut; the wrapper does not bind it.

### 4. Nexa (Ask Nexa + chat panel)

| You pass            | What it does                                                                                                                                                                     |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `showAssistant`     | Shows **Ask Nexa** under the brand (an icon on collapsed / narrow rails).                                                                                                        |
| `onAssistantClick`  | Called on click and on **⌘J / Ctrl+J**. Usually toggles your chat store.                                                                                                         |
| `GlobalChatSidebar` | Your chat UI. It renders in a **full-height panel pinned to the right**, over the page: the content keeps its full width, and notifications and the user menu open on top of it. |
| `useChatSidebar`    | A hook returning `{ isOpen }`; the panel is shown while `isOpen` is true.                                                                                                        |
| `onChatClose`       | Called on Esc while the panel is open. Put a close button inside your chat UI too.                                                                                               |
| `assistantActive`   | Highlights the Nexa button while the chat is open.                                                                                                                               |
| `assistantBusy`     | Animated border while a reply is streaming.                                                                                                                                      |

The panel stays mounted after it is first opened, so an unfinished conversation survives closing it. It is 420px wide (`chatPanelWidth`) and the full height of the screen; on phones it fills the screen above the bottom bar (tap Nexa again to close it). Your chat UI should fill the panel (`height: 100%`, flex column).

A Zustand store for it:

```js
// stores/nexa.js
import { create } from 'zustand';

export const useNexaStore = create(set => ({
	isOpen: false,
	isStreaming: false,
	toggle: () => set(s => ({ isOpen: !s.isOpen })),
	close: () => set({ isOpen: false })
}));
```

Options: `chatPanelMode='floating'` opens it as a card in the bottom-right corner instead (`chatPanelPosition='left'` puts that card beside the sidebar); `assistantPlacement='floating'` moves the Nexa button itself to the bottom-right corner (it moves left of the open panel); `assistantShortcut={false}` turns off ⌘J.

### 5. User, notifications and the user menu

The user sits at the bottom of the sidebar with the notifications bell beside it. Clicking the user opens:

```
┌──────────────────────────┐
│ (GP) Gabriel Paet        │  userName, userRole, userAvatar
│      Standard user       │
├──────────────────────────┤
│ 🔔 Notifications      25 │  showNotifications, notificationCount
│ 📣 What's New          1 │  userMenuItems (yours)
│ ⚙  Settings              │  showSettings, onSettingsClick
├──────────────────────────┤
│ — THEME                  │  showThemeToggler, theme, onThemeToggle
│ [ Light ][  Dark  ]      │
├──────────────────────────┤
│ ↪ Log out                │  onLogout
└──────────────────────────┘
```

- The wrapper does not fill in the user by itself: pass `userName`, `userRole` and `userAvatar`. `onVerify` hands you the stored user once after the session check, which is a convenient place to put it in your store. Without an avatar, the initials of `userName` are shown.
- The bell and the Notifications entry both open a right-hand drawer with your `NotificationSidebarContent` (it receives `onClose`). Without it they only show the count.
- `userMenuItems` adds your own entries between Notifications and Settings:

```jsx
// app/(app)/shellConfig.jsx
import { MegaphoneIcon as CampaignOutlined } from 'lucide-react';

export const userMenuItems = router => [
	{
		key: 'whats-new',
		label: "What's New",
		icon: <CampaignOutlined fontSize='small' />,
		badge: 1, // red pill; hidden when 0
		onClick: () => router.push('/whats-new')
	}
];
```

- The Light / Dark switch calls `onThemeToggle` when the other mode is picked; you own the mode and pass it back as `theme`.

#### The `panel` variant: account menu

`sidebarVariant='panel'` keeps the same collapsible sidebar (brand, Ask Nexa, your search, links) and swaps the user menu for a larger account menu: a header that links to the profile and a settings card. Desktop only: phones keep the bottom bar and the standard user menu.

```
┌──────────────────────────────┐
│ (GP) Gabriel Paet            │  userName, userEmail, userRole, userAvatar;
│      gabriel@lumora.capital  │  the whole row calls onProfileClick
│      STANDARD USER           │  (role swaps to "View profile" on hover)
├──────────────────────────────┤
│ ☼ Theme          [ ☼ | ☾ ]   │  showThemeToggler, theme, onThemeToggle
│ ⚙  Settings                › │  settingsSections (card) or onSettingsClick
├──────────────────────────────┤
│ ↪ Log out                    │  onLogout
└──────────────────────────────┘
```

Entries render only when their prop is set. `userMenuItems` is not used by this menu.

- **Updates drawer.** Notifications and What's New live behind the footer bell, not in this menu. With `NotificationSidebarContent` the bell opens the drawer with `initialTab='notifications'`; without it, the bell calls `onNotificationsClick`. Its badge shows `notificationCount + whatsNewCount`, since the drawer holds both tabs.
- **Settings card.** Pass `settingsSections` and Settings opens a second card of collapsible sections (expanded unless `defaultOpen: false`) beside the menu instead of calling `onSettingsClick`. Choosing a row runs its own `onClick`, else `onSettingsItemClick(item, section)`, else `onLinkClick(item.path)`.

```jsx
<LumoraWrapper
	sidebarVariant='panel'
	userEmail={user?.email}
	onProfileClick={() => router.push('/profile')}
	settingsSections={[
		{
			title: 'Configuration',
			items: [
				{ text: 'Status management', path: '/settings/status' },
				{ text: 'Workflow', path: '/settings/workflow' }
			]
		},
		{
			title: 'Admin',
			items: [{ text: 'Users & Roles', path: '/admin/users' }]
		}
	]}
	// ...the props from section 1
/>
```

#### Support requests

Users can open a support request from anywhere, without leaving their page, while Help & support stays the page with their past requests. Put the same handler in two places:

```jsx
const [requestOpen, setRequestOpen] = useState(false);
const openRequestDialog = () => setRequestOpen(true);

// 1. The + on the Help & support row (expanded sidebar, mobile Menu sheet)
export const secondaryLinks = [
	{
		text: 'Help & support',
		path: '/help',
		icon: <HeadsetMicOutlined />,
		action: { label: 'New request', icon: <AddRounded />, onClick: openRequestDialog }
	}
];

// 2. The user menu (always reachable: collapsed rail, narrow rails, mobile Account)
userMenuItems={[
	{
		key: 'support-request',
		label: 'Submit a request',
		icon: <SupportAgentOutlined fontSize='small' />,
		onClick: openRequestDialog
	}
]}

// Your existing popup, rendered once in the shell
<SupportRequestDialog open={requestOpen} onClose={() => setRequestOpen(false)} />
```

Because `onClick` closes over state, build `secondaryLinks` inside your shell component (or with `useMemo`) rather than at module level.

### 6. Content spacing and full-width pages

Everything you render as `children` goes in the content area, which has 18px of padding from `md` up (16px on phones). Most Centra pages need nothing else. Two layouts come up:

**List pages** (Deals, CRM lists, dashboards): the title, toolbar, tabs card and grid all sit inside the padding. Render them as they are.

```
┌─ content area ──────────────────────────────┐
│ ← 18px →  Deals              [toolbar] [+]  │
│           ┌ tabs ──────────────────────────┐│
│           └────────────────────────────────┘│
│           [card] [card] [card]              │
└─────────────────────────────────────────────┘
```

**Detail pages** (a deal, a company): a white header with the back link, stage stepper, title and tabs runs edge to edge, and the body below keeps the padding. Wrap the header in `FullBleedSection`:

```
┌─ content area ──────────────────────────────┐
│█ ‹ Back to Deals   ● ─ ○ ─ ○ ─ ○ ─ ○       █│  ← FullBleedSection sticky
│█ Project Cotton            [Confirm move]  █│    (white, edge to edge,
│█ Overview  Pricing  Securities  …          █│     pinned while scrolling)
│           [Deal information   ] [Updates ]  │  ← padded body
│           [Pricing            ]             │
└─────────────────────────────────────────────┘
```

```jsx
import { FullBleedSection } from '@lumora/lumora-wrapper-component';

export default function DealPage() {
	return (
		<>
			<FullBleedSection sticky>
				<BackLink />
				<StageStepper />
				<DealTitle />
				<DealTabs />
			</FullBleedSection>

			<DealBody />
		</>
	);
}
```

| `FullBleedSection` prop | Default              | Description                                                                                                |
| ----------------------- | -------------------- | ---------------------------------------------------------------------------------------------------------- |
| `sticky`                | `false`              | Pin to the top while the page scrolls (below the mobile top bar on phones).                                |
| `flushTop`              | `true`               | Start flush with the top of the content area. `false` for a band further down.                             |
| `inset`                 | `true`               | Keep the page padding inside, so its content lines up with the body. `false` lets content touch the edges. |
| `background`            | `'background.paper'` | Band color: a CSS colour, or `'background.paper'` / `'background.default'` (the `--bg-surface` / `--bg-page` tokens). |
| `divider`               | `true`               | Hairline under the band.                                                                                   |
| `className`, `style`    | —                    | Extra classes and inline styles. (`sx` is still accepted as a flat object of CSS properties; deprecated.)  |

It follows `contentPadding` automatically, including per-breakpoint values, through the `--lumora-content-padding` variable the wrapper sets.

**Changing the padding** with `contentPadding`: spacing units (8px each), a CSS length, or per breakpoint (`xs`/`sm`/`md`/`lg`/`xl` at 0/600/900/1200/1536px).

```jsx
contentPadding={5}                   // 40px everywhere
contentPadding={{ xs: 2, lg: 6 }}    // per breakpoint
contentPadding={0}                   // no padding: the page does all its own spacing
```

Use a single length per breakpoint when a page uses `FullBleedSection`; a two-value padding such as `'24px 40px'` can't be mirrored by it. For a whole route without padding, pass it per path:

```jsx
const noPaddingRoutes = ['/reports/builder'];
contentPadding={noPaddingRoutes.includes(pathname) ? 0 : undefined}
```

Your own sticky elements (e.g. a right-hand panel) can pin with `top: 'var(--lumora-sticky-top)'` plus the height of anything already pinned above them.

### 7. Mobile

Below the `md` breakpoint (900px) the sidebar goes away and phones get:

```
┌─────────────────────────────────┐
│ CENTRA //                  ◔26  │  top bar: brand, notifications
├─────────────────────────────────┤
│                                 │
│   your page                     │  content, padded clear of both bars
│                                 │
├─────────────────────────────────┤
│  ≡     ▣      N      ⌕     GP   │  bottom bar
│ Menu  Deals  Nexa  Search  Acct │  (Deals: mobileBottomBarLinks)
└─────────────────────────────────┘
```

| Bottom bar item | Opens                                                                                                                                                  | Shown when                   |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------- |
| Menu            | A sheet rising from the bottom with `sidebarLinks` / `secondarySidebarLinks` (thumb reach; swipe down to close)                                        | `showSidebar`                |
| Pinned pages    | Navigates via `onLinkClick`; highlighted from `activePath`                                                                                             | `mobileBottomBarLinks` (1–2) |
| Nexa            | Calls `onAssistantClick`; the chat fills the screen above the bar. Captioned with `assistantLabel` (default "Nexa"); screen readers hear `Ask <label>` | `showAssistant`              |
| Search          | A sheet from the top with your `searchComponent`, its field focused                                                                                    | `searchComponent` is set     |
| Account         | The same user menu as desktop                                                                                                                          | `showProfile`                |

The notifications bell (with the unread badge) sits at the right of the top bar and opens your `NotificationSidebarContent` drawer; it shows when `showNotifications` is on.

**Keeping the bar even:** Menu, Nexa, Search and Account make four items. Pin one of your pages to get five, with Nexa in the middle:

```jsx
mobileBottomBarLinks={mainLinks.filter(link => link.path === '/deals')}
```

Pinned links are ordinary `SidebarLink`s (they need a `path`); at most two are shown.

Apart from `mobileBottomBarLinks`, the bar is built from the props you already send. Items whose prop is off are left out and the rest share the width. The bar respects the phone's home-indicator area.

Search opens from the top on purpose: the keyboard rises from the bottom and would cover a field placed there.

Prefer the previous hamburger drawer (everything inside one drawer)? Pass `mobileNavigation='drawer'`.

Pinned elements: `FullBleedSection sticky` pins below the top bar on phones automatically; for your own, use `top: 'var(--lumora-sticky-top)'`.

### 8. Colors

The defaults are neutral (white sidebar, green accent). The Centra mockup colors, for light mode:

```js
// app/(app)/shellConfig.jsx
export const centraColors = {
	sidebarBackgroundColor: '#ffffff',
	sidebarForegroundColor: '#23403b', // idle links, icons, user row
	sidebarAccentColor: '#35564f', // active link fill
	activeSidebarForegroundColor: '#ffffff',
	groupAccentColor: 'rgba(53, 86, 79, 0.08)', // hover / open group / open user row
	brandColor: '#4f8a80', // CENTRA wordmark + logo
	contentBackgroundColor: '#f2f6f4'
};
```

In dark mode, leave them out and the wrapper uses its dark defaults. The shell inherits your app's font. It no longer wraps your page in a theme provider of its own: the page is styled by your app alone. `getDesignTokens(mode)` still returns the old MUI tokens as plain data, for an app that still builds an MUI theme (`createTheme(getDesignTokens(mode))`).

## Props checklist

| Area         | Pass                                                                                                                                            | Notes                                                                                               |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| **Required** | `apiBaseUrl`, `redirectToLogin`, `onLogout`, `children`                                                                                         | `redirectToLogin` must be stable (`useCallback`).                                                   |
| Layout       | `sidebarVariant='panel'`, `sidebarLinks`, `secondarySidebarLinks`, `activePath`, `onLinkClick`, `mobileBottomBarLinks`                          | The default variant is `rail`; Centra uses `panel` (the collapsible sidebar plus the account menu). |
| Sidebar top  | `appName`, `logo?`, `onBrandClick?`, `searchComponent`                                                                                          |                                                                                                     |
| Nexa         | `showAssistant`, `onAssistantClick`, `GlobalChatSidebar`, `useChatSidebar`, `onChatClose`, `assistantActive`, `assistantBusy`, `assistantLabel` |                                                                                                     |
| User         | `userName`, `userRole`, `userAvatar`, `onVerify`                                                                                                | Not filled in automatically.                                                                        |
| User menu    | `notificationCount`, `NotificationSidebarContent`, `userMenuItems`, `onSettingsClick`, `showThemeToggler`, `theme`, `onThemeToggle`             |                                                                                                     |
| Account menu | `sidebarVariant='panel'` with `userEmail`, `onProfileClick`, `userMenuItems`                                                                    | Optional; see [the panel variant](#the-panel-variant-account-menu).                                 |
| Content      | `contentPadding` (per route when needed); wrap detail-page headers in `FullBleedSection`                                                        | Import `FullBleedSection` from the package.                                                         |
| Look         | the [color props](#8-colors)                                                                                                                    |                                                                                                     |

## Props reference

Every prop is also documented in the TypeScript definitions, so your editor shows it on hover.

### Session

| Prop                  | Type                                                    | Default | Description                                                                                               |
| --------------------- | ------------------------------------------------------- | ------- | --------------------------------------------------------------------------------------------------------- |
| `apiBaseUrl`          | `string`                                                | —       | **Required** unless `sessionManagedByHost`. Base URL for the token refresh call.                                                        |
| `redirectToLogin`     | `() => void`                                            | —       | **Required** unless `sessionManagedByHost`. Called when there is no session. Keep it stable; the session check re-runs when it changes. |
| `sessionManagedByHost` | `boolean` | `false` | The app checks the session itself; see [Session and tokens](#session-and-tokens). |
| `onLogout`            | `(error?: Error) => void \| Promise<void>`              | —       | **Required.** Called from the user menu. Call your logout API and clear tokens here.                      |
| `onVerify`            | `(user: { name, email, profilePicture, role }) => void` | —       | Called once with the stored user after the session check.                                                 |
| `enableRefreshToken`  | `boolean`                                               | `false` | Token check / refresh on mount ([details](#session-and-tokens)).                                          |
| `holdSessionSkeleton` | `boolean`                                               | `false` | Show the session-check skeleton instead of the app ([details](#session-and-tokens)).                      |

### Layout and navigation

| Prop                    | Type                                                   | Default                 | Description                                                                                                                                                                                                                                                                                                                                   |
| ----------------------- | ------------------------------------------------------ | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sidebarVariant`        | `'rail' \| 'collapsible' \| 'rail-labeled' \| 'panel'` | `'rail'`                | `collapsible`: a 72px icon rail that opens to a 288px panel over the page while hovered (the page never moves; there is no toggle). `rail`: fixed 100px icon rail. `rail-labeled`: fixed 80px rail with captions. `panel`: the collapsible rail with the [account menu](#the-panel-variant-account-menu) in place of the user menu (desktop). |
| `sidebarAlwaysExpanded` | `boolean` | `false` | Keep the `collapsible` / `panel` sidebar open beside the page instead of opening on hover. Desktop only. |
| `showSidebar`           | `boolean`                                              | `true`                  | Hide the sidebar (desktop) / drawer (mobile).                                                                                                                                                                                                                                                                                                 |
| `mobileNavigation`      | `'bottom-bar' \| 'drawer'`                             | `'bottom-bar'`          | Phones: bottom bar with Menu, pinned pages, Nexa, Search and Account (notifications in the top bar), or a hamburger drawer holding everything ([Mobile](#7-mobile)).                                                                                                                                                                          |
| `mobileBottomBarLinks`  | `SidebarLink[]`                                        | —                       | Pages pinned in the mobile bottom bar between Menu and Nexa; one keeps the bar at five items. Max two.                                                                                                                                                                                                                                        |
| `sidebarLinks`          | `SidebarLink[]`                                        | `[]`                    | Main navigation.                                                                                                                                                                                                                                                                                                                              |
| `secondarySidebarLinks` | `SidebarLink[]`                                        | `[]`                    | Links pinned to the bottom, above the user.                                                                                                                                                                                                                                                                                                   |
| `activePath`            | `string`                                               | —                       | Highlights the matching link and opens its parents.                                                                                                                                                                                                                                                                                           |
| `onLinkClick`           | `(path: string) => void`                               | —                       | Called with the clicked link's path. Navigate here.                                                                                                                                                                                                                                                                                           |
| `showSidebarRailTitles` | `boolean`                                              | `false`                 | `rail` only: caption under each icon.                                                                                                                                                                                                                                                                                                         |
| `alertProps`            | `{ show, title, message, buttonText, onButtonClick }`  | —                       | Card under the links (expanded panel, rail, drawer).                                                                                                                                                                                                                                                                                          |
| `contentPadding`        | `number \| string \| { xs?, sm?, md?, lg?, xl? }`      | `{ xs: 2, md: '18px' }` | Padding around the page; also exposed as `--lumora-content-padding`. `0` for full-bleed pages.                                                                                                                                                                                                                                                |

### Sidebar top

| Prop              | Type              | Default       | Description                                                                         |
| ----------------- | ----------------- | ------------- | ----------------------------------------------------------------------------------- |
| `appName`         | `string`          | `'Dashboard'` | Wordmark (the narrow rails show the logo only).                                     |
| `logo`            | `React.ReactNode` | Lumora logo   | Brand logo. On the collapsed rail it shows alone and keeps its `onBrandClick` link. |
| `onBrandClick`    | `() => void`      | —             | Makes the brand a button (e.g. go to the dashboard).                                |
| `searchComponent` | `React.ReactNode` | —             | Your global search ([how it is placed](#3-global-search)).                          |

### Nexa

| Prop                 | Type                        | Default     | Description                                                                                                                      |
| -------------------- | --------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `showAssistant`      | `boolean`                   | `false`     | Show the Ask Nexa button.                                                                                                        |
| `onAssistantClick`   | `() => void`                | —           | Click and ⌘J handler; usually toggles the chat.                                                                                  |
| `assistantActive`    | `boolean`                   | `false`     | Highlight while the chat is open.                                                                                                |
| `assistantBusy`      | `boolean`                   | `false`     | Animated border while a reply streams.                                                                                           |
| `assistantPlacement` | `'sidebar' \| 'floating'`   | `'sidebar'` | Button under the brand, or in the bottom-right corner.                                                                           |
| `assistantShortcut`  | `string \| false`           | `'j'`       | ⌘ / Ctrl + this letter opens Nexa; `false` turns it off.                                                                         |
| `assistantLabel`     | `string`                    | `'Nexa'`    | Name in the phone bottom bar: its caption, and `Ask <label>` for screen readers.                                                 |
| `GlobalChatSidebar`  | `React.ComponentType`       | —           | Your chat UI, shown in the chat panel.                                                                                           |
| `useChatSidebar`     | `() => { isOpen: boolean }` | —           | Hook telling the wrapper whether the chat is open.                                                                               |
| `onChatClose`        | `() => void`                | —           | Called on Esc while the chat is open.                                                                                            |
| `chatPanelMode`      | `'docked' \| 'floating'`    | `'docked'`  | `docked`: full height, pinned right, over the page. `floating`: a card in a corner. (`'inline'` still works and means `docked`.) |
| `chatPanelPosition`  | `'right' \| 'left'`         | `'right'`   | Floating card corner; `left` sits beside the sidebar.                                                                            |
| `chatPanelWidth`     | `number`                    | `420`       | Chat width in px (fills the screen above the bottom bar on phones).                                                              |

### User and notifications

| Prop                         | Type                                            | Default   | Description                                                                                                                                 |
| ---------------------------- | ----------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `showProfile`                | `boolean`                                       | `true`    | The user row and its menu.                                                                                                                  |
| `userName`                   | `string`                                        | `'User'`  | Name; also gives the avatar initials.                                                                                                       |
| `userRole`                   | `string`                                        | `'User'`  | Shown under the name (`"ADMIN"` → `"Admin"`).                                                                                               |
| `userAvatar`                 | `string`                                        | —         | Avatar image URL.                                                                                                                           |
| `showNotifications`          | `boolean`                                       | `true`    | Bell beside the user and the Notifications menu entry.                                                                                      |
| `notificationCount`          | `number`                                        | `0`       | Unread count on the Notifications entry. The bell badge adds `whatsNewCount` to it.                                                         |
| `NotificationSidebarContent` | `React.ComponentType<{ onClose, initialTab? }>` | —         | Drawer content opened by the bell / menu entry. `initialTab` is `'notifications'`, or `'whats-new'` from the panel menu's What's New entry. |
| `userMenuItems`              | `UserMenuItem[]`                                | —         | `{ key, label, icon?, badge?, onClick? }` entries before Settings.                                                                          |
| `showSettings`               | `boolean`                                       | `true`    | Settings entry.                                                                                                                             |
| `onSettingsClick`            | `() => void`                                    | —         | Usually opens your settings / profile page.                                                                                                 |
| `showThemeToggler`           | `boolean`                                       | `false`   | Light / Dark switch in the menu.                                                                                                            |
| `theme`                      | `'light' \| 'dark'`                             | `'light'` | Current mode of the shell (keep `html[data-color-scheme]` in step with it).                                                                 |
| `onThemeToggle`              | `() => void`                                    | —         | Called when the other mode is picked.                                                                                                       |

### Account menu (`panel` variant)

Used only with `sidebarVariant='panel'` ([details](#the-panel-variant-account-menu)).

| Prop                   | Type                                                     | Default | Description                                                                                     |
| ---------------------- | -------------------------------------------------------- | ------- | ----------------------------------------------------------------------------------------------- |
| `userEmail`            | `string`                                                 | —       | Shown in the account menu header, under the name.                                               |
| `onProfileClick`       | `() => void`                                             | —       | Makes the header a link to the profile ("View profile" on hover).                               |
| `whatsNewCount`        | `number`                                                 | `0`     | Added to the bell's badge.                                                                      |
| `onNotificationsClick` | `() => void`                                             | —       | Bell handler, when there is no `NotificationSidebarContent`.                                    |
| `settingsSections`     | `SettingsSection[]`                                      | —       | Settings opens a card of these sections instead of calling `onSettingsClick`.                   |
| `onSettingsItemClick`  | `(item: SettingsItem, section: SettingsSection) => void` | —       | A settings row was chosen; runs after the row's own `onClick`, before `onLinkClick(item.path)`. |

### Colors and styles

| Prop                                      | Type             | Default                  | Description                                                                            |
| ----------------------------------------- | ---------------- | ------------------------ | -------------------------------------------------------------------------------------- |
| `accentColor`                             | `string`         | `'#01584f'`              | Base accent; default for `sidebarAccentColor` and the logo tint.                       |
| `sidebarAccentColor`                      | `string`         | `accentColor`            | Active / hovered link fill.                                                            |
| `activeSidebarForegroundColor`            | `string`         | auto-contrast            | Text and icon on the active link.                                                      |
| `sidebarForegroundColor`                  | `string`         | accent / white           | Idle links, icons, search icon and user row.                                           |
| `groupAccentColor`                        | `string`         | tint of the accent       | Open groups, hover, and the user row while its menu is open.                           |
| `brandColor`                              | `string`         | sidebar text             | Wordmark and default-logo tint.                                                        |
| `sidebarBackgroundColor`                  | `string`         | `'#ffffff'` / dark paper | Sidebar surface.                                                                       |
| `sidebarHeaderBackgroundColor`            | `string`         | sidebar surface          | Sidebar header and mobile top bar; a custom color switches the brand to auto-contrast. |
| `contentBackgroundColor`                  | `string`         | `'#f2f9fc'` / dark       | Content area background.                                                               |
| `style`, `sidebarStyles`, `contentStyles` | `CSSProperties`  | —                        | Inline styles for the root, the sidebar and the content area (were `sx`; a flat `sx` object still works). |
| `className`, `sidebarClassName`, `contentClassName` | `string` | —              | Classes for the root, the sidebar and the content area.                                |

### Types

```ts
type SidebarLink = {
	text: string;
	path?: string; // optional when the link only groups subitems
	icon: React.ReactNode;
	subitems?: SidebarSubLink[];
	action?: SidebarLinkAction; // a button at the end of the row (links without subitems)
};

type SidebarLinkAction = {
	label: string; // accessible name and tooltip
	icon: React.ReactNode;
	onClick: () => void;
};

type SidebarSubLink = {
	text: string;
	path?: string;
	icon?: React.ReactNode;
	subitems?: SidebarSubLink[]; // a section: a third level
};

type UserMenuItem = {
	key: string;
	label: string;
	icon?: React.ReactNode;
	badge?: number;
	onClick?: () => void;
};

type UpdatesTab = 'notifications' | 'whats-new';

interface NotificationSidebarContentProps {
	onClose: () => void;
	initialTab?: UpdatesTab; // which tab to open on
}

// `panel` variant
type SettingsItem = {
	key?: string; // stable id (defaults to a slug of text)
	text: string;
	path?: string; // routed through onLinkClick when there is no onClick / onSettingsItemClick
	onClick?: () => void;
	disabled?: boolean;
};

type SettingsSection = {
	title: string; // collapsible header, e.g. "Configuration"
	items: SettingsItem[];
	defaultOpen?: boolean; // default true
};
```

Also exported: `FullBleedSection` ([detail-page headers](#6-content-spacing-and-full-width-pages)), `CollapsibleSidebar` (the sidebar on its own), `Kbd`, `getDesignTokens`, and the session helpers below.

## Session and tokens

On mount the wrapper reads tokens from `localStorage` (`lumoraAccessToken`, `lumoraRefreshToken`, `lumoraUser`; the old `accessToken` / `refreshToken` / `user` keys are migrated automatically). With no token it clears storage and calls `redirectToLogin`; otherwise it renders and passes the stored user to `onVerify`.

Store tokens after your login flow:

```js
import { storeAuthTokens } from '@lumora/lumora-wrapper-component';

storeAuthTokens(accessToken, refreshToken, {
	name,
	email,
	profilePicture,
	role
});
```

With `enableRefreshToken`, the wrapper also checks tokens on mount: if only a refresh token is stored it calls `POST {apiBaseUrl}/auth/refresh` and stores the result, or clears the session and calls `redirectToLogin` if that fails. It does not attach tokens to your app's own API calls.

While the session is checked, the wrapper shows a skeleton of the app shell: the sidebar rail (or the mobile top bar) at its real size and a placeholder page. Set `holdSessionSkeleton` to keep it on screen, for example to preview it.

Other helpers: `clearAuthTokens`, `getAuthTokens`, `isAuthenticated`, `getCurrentUser`, `getAuthErrorMessage`, `logAuthError`, `AuthError`, `AUTH_ERROR_CODES`.

### An app with its own session

An app that signs people in itself, for example with an httpOnly cookie checked on the server, passes `sessionManagedByHost` and renders the wrapper only for a signed-in user:

```jsx
<LumoraWrapper sessionManagedByHost onLogout={logOut}>
	{children}
</LumoraWrapper>
```

The wrapper then never reads, refreshes or clears stored tokens, never redirects and does not call `onVerify`; `apiBaseUrl` and `redirectToLogin` are not needed. It shows the skeleton only until the page is running in the browser.

## Migrating from the header version

The navbar is gone. These props still compile but have moved or do nothing:

| Old prop                                                              | Now                                                                     |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `customNavbar` / `customNavbarProps`                                  | Use `searchComponent`. Until you switch, it renders in the search slot. |
| `showSearchbar`, `searchValue`, `onSearchChange`, `onSearchSubmit`    | No built-in search anymore; pass `searchComponent`.                     |
| `showHeader`, `headerStyles`, `navbarBackground`, `navbarAccentColor` | No effect.                                                              |
| `rightExtraContent`                                                   | No effect; use `userMenuItems` for extra entries.                       |
| `userEmail`, `onProfileClick`                                         | Used by the `panel` variant's account menu; no effect elsewhere.        |
| `pageName`, `onAccountClick`, `sidebarSectionTitle`                   | No effect.                                                              |

Behavior changes: Nexa is a sidebar button (was in the navbar); the chat opens in a full-height panel pinned to the right, over the page (it used to be a column that narrowed the content; `chatPanelMode='inline'` now gives the pinned panel too); phones get a bottom bar instead of the hamburger (`mobileNavigation='drawer'` for the old drawer).

## Development

```bash
npm install
npm run dev          # playground at http://localhost:5173
npm test             # Jest + Testing Library
npm run typecheck
npm run build        # library -> dist/ (JS, types, and dist/lumora-wrapper.css via build:css)
```

### Styling the shell

Components are styled with Tailwind v4 classes carrying the `lw:` prefix (`lw:flex lw:hover:bg-accent`), joined with `cn()` from `src/lib/utils.ts`. `src/lib/styles.css` is the stylesheet's source: the token names match Nexa's `ui-theme.css` (`bg-surface`, `text-muted-foreground`, `border-border`, `bg-primary`…), breakpoints are MUI's (sm 600, md 900, lg 1200, xl 1536), and the primitives in `src/lib/components/ui/` (button, tooltip, popover, dropdown-menu, sheet, badge, skeleton, separator) mirror Nexa's `src/components/ui/`. Colours computed at runtime from props (accents, tints, measured positions) go in inline styles or in CSS variables read by an arbitrary class (`lw:hover:bg-(--lw-row-hover-bg)`). Only classes written out in full are compiled, so never build a class name from a template.

### Playground

`npm run dev` opens a demo app (`src/demo/`) wrapped in LumoraWrapper. The button at the top right opens a panel that toggles props live: sidebar variant, light/dark, nested links, a stand-in search component, notifications and their drawer, the user menu, Ask Nexa (or floating) with the pinned chat panel (or floating card), alert card, Centra colors, a deal detail page with a full-width sticky header, no-padding mode and the token check. "Log out" clears the tokens so you can watch the session gate redirect. Settings survive reloads, and any of them can be set from the URL, e.g. `?sidebarVariant=rail&mode=dark&showSearch=0`. Narrow the window below 900px for the mobile drawer.

See [TESTING.md](TESTING.md) for the test suites.

### Releasing

Consumers install from GitHub, so `dist/` is committed. Run `npm run build` and commit `dist/` with every change to `src/lib`.
