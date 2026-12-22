import React, {
	useCallback,
	useEffect,
	useLayoutEffect,
	useMemo,
	useRef,
	useState
} from 'react';
import { clearAuthTokens, getCurrentUser, isAuthenticated } from '../authUtils';
import { createAxiosClient } from '../axiosClient';
import { validateAndRefreshTokens } from '../tokenValidator';
import { cn } from '../utils';
import AssistantButton from './AssistantButton';
import Brand from './Brand';
import CardAlert from './CardAlert';
import ChatPanel from './ChatPanel';
import CollapsibleSidebar from './CollapsibleSidebar';
import MenuContent from './MenuContent';
import MobileBottomNav, {
	MOBILE_BOTTOM_NAV_HEIGHT_PX
} from './MobileBottomNav';
import MobileSearchSheet from './MobileSearchSheet';
import MobileTopBar from './MobileTopBar';
import NotificationBell, { NotificationIconContext } from './NotificationBell';
import PanelSidebar from './PanelSidebar';
import LumoraShellSkeleton, { type ShellColor } from './LumoraShellSkeleton';
import {
	COLLAPSIBLE_COLLAPSED_WIDTH_PX,
	type ContentPadding,
	AUTO_HIDE_RAIL_WIDTH_PX,
	DEFAULT_CONTENT_PADDING,
	FLOATING_RAIL_GAP_PX,
	FLOATING_RAIL_GUTTER_PX,
	FLOATING_RAIL_RADIUS_PX,
	FLOATING_RAIL_WIDTH_PX,
	COLLAPSIBLE_EXPANDED_WIDTH_PX,
	getDesktopSidebarWidthPx,
	usesPinnedSidebar,
	MOBILE_BAR_HEIGHT_PX,
	RAIL_LABELED_WIDTH_PX,
	resolveContentBackground,
	resolveContentPadding,
	resolveSidebarSurface,
	usesAutoHideRail,
	usesFlyoutSubmenu
} from './shellLayout';

export type { ContentPadding };
import { PlatformSwitcherLogo, type LumoraPlatform } from './PlatformMenu';
import SidebarFooter, { type SidebarFooterProps } from './SidebarFooter';
import type { UserMenuItem } from './UserMenu';
import SidebarSearch from './SidebarSearch';
import GlassLayer from './GlassLayer';
import {
	GlassAccentContext,
	REDUCED_MOTION_FADE_FAST,
	SidebarSurfaceContext
} from './liquidGlass';
import { ShellThemeContext } from './shellTheme';
import { deriveGroupTint, getContrastText, withAlpha } from './sidebarUtils';
import { Sheet, SheetContent } from './ui/sheet';
import { useIsMobile } from './useMediaQuery';
import useEdgeReveal from './useEdgeReveal';
import useHoverExpand from './useHoverExpand';
import useHoverPopup from './useHoverPopup';
import {
	measureUpdatesDrawerPlacement,
	type UpdatesDrawerPlacement
} from './updatesDrawerPlacement';

/** Width of the drawer-mode links drawer (capped at 85% of the screen). */
const MOBILE_DRAWER_WIDTH_PX = 300;

const HOVER_PANEL_TRANSITION =
	'width 220ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 220ms ease';
/** Reach of the glow at the edge that hints the hidden rail comes in there. */
const AUTO_HIDE_GLOW_PX = 72;
/** Half the height of the glow, centred on the pointer. */
const AUTO_HIDE_GLOW_HALF_HEIGHT_PX = 90;
/** The strip at the window's left edge that brings an auto-hidden rail in. */
const AUTO_HIDE_EDGE_PX = 18;
const AUTO_HIDE_TRANSITION =
	'transform 240ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 180ms ease';

/** Floating Nexa button (52px) plus a 16px gap, kept clear by the chat popup. */
const FLOATING_ASSISTANT_CLEARANCE_PX = 68;

/** Mac shows ⌘, everything else Ctrl. */
const isApplePlatform = () =>
	typeof navigator !== 'undefined' &&
	/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/**
 * A child of a sidebar parent. It is a page (`path`), or — with `subitems`
 * of its own — a section grouping pages, which gives an area a third level
 * (`CRM › Marketing › Campaigns`). A section without a path only expands and
 * collapses. Every variant renders the nesting recursively, but the visual
 * design assumes three levels: deeper trees indent further and nothing more.
 */
export type SidebarSubLink = {
	text: string;
	path?: string;
	icon?: React.ReactNode;
	subitems?: SidebarSubLink[];
};

/** A quick action shown at the end of a sidebar row, e.g. "New request". */
export type SidebarLinkAction = {
	/** Accessible name and tooltip. */
	label: string;
	icon: React.ReactNode;
	onClick: () => void;
};

/** A top-level sidebar link. `path` is optional when it only groups `subitems`. */
export type SidebarLink = {
	text: string;
	path?: string;
	icon: React.ReactNode;
	/**
	 * A second, lighter line under `text` in the expanded sidebar and the mobile
	 * menu, e.g. the role beneath a person's name. The collapsed rail shows it in
	 * the icon's tooltip.
	 */
	subtitle?: string;
	subitems?: SidebarSubLink[];
	/**
	 * A button at the end of the row (links without `subitems`), for an action
	 * next to the page, like opening a request popup beside the requests list.
	 * Shown in the expanded sidebar and the mobile menu; the narrow rails have
	 * no room for it, so also offer it elsewhere (e.g. `userMenuItems`).
	 */
	action?: SidebarLinkAction;
	/**
	 * A divider under this link, splitting the list into sections (e.g. pins
	 * above, pages below). Ignored on the last link of its list.
	 */
	dividerAfter?: boolean;
	/**
	 * A divider above this link. On the first link it sets the list apart
	 * from the logo above it.
	 */
	dividerBefore?: boolean;
	/**
	 * Draws this main link above the search and Ask Nexa, straight under the
	 * logo, e.g. the app's home page.
	 */
	aboveSearch?: boolean;
};

/** Tabs of the right-side updates drawer. */
export type UpdatesTab = 'notifications' | 'whats-new';

/** Props the wrapper passes to the host's updates-drawer content component. */
export interface NotificationSidebarContentProps {
	onClose: () => void;
	/**
	 * Tab to show when the drawer opens: `'notifications'` from the bell and
	 * the Notifications entry, `'whats-new'` from the `panel` account menu's
	 * What's New entry. Hosts with a single-purpose drawer can ignore it.
	 */
	initialTab?: UpdatesTab;
}

/** @deprecated Row of the removed `panel` Settings card; kept for type imports. */
export type SettingsItem = {
	/** Stable id (defaults to a slug of `text`). */
	key?: string;
	text: string;
	/** Routed through `onLinkClick` when no `onClick`/`onSettingsItemClick`. */
	path?: string;
	onClick?: () => void;
	disabled?: boolean;
};

/** @deprecated Group of the removed `panel` Settings card; kept for type imports. */
export type SettingsSection = {
	title: string;
	items: SettingsItem[];
	defaultOpen?: boolean;
};

export type { LumoraPlatform };

export interface LumoraWrapperProps {
	children: React.ReactNode;
	sidebarLinks?: SidebarLink[];
	secondarySidebarLinks?: SidebarLink[];
	/** Brand wordmark in the sidebar header (and the mobile top bar). */
	appName?: string;
	showSidebar?: boolean;
	/** When true on desktop (`md`+), rail shows `link.text` under each icon (drawer width is unchanged). */
	showSidebarRailTitles?: boolean;
	/**
	 * Desktop sidebar layout. `'rail'` (default) is the fixed icon rail; `'collapsible'`
	 * is a full-height panel with its own 60px header (hamburger toggle + brand) that
	 * switches between expanded (icon + label rows) and a collapsed icon rail,
	 * persisting its state to localStorage; `'rail-labeled'` is a fixed narrow rail
	 * with the label stacked under each icon that never collapses (no toggle).
	 * `'panel'` is the collapsible panel with a richer account menu in place of
	 * the user menu: a profile header, Theme, the host's `userMenuItems`
	 * (Settings and any other links) and Log out. Desktop only; phones use the standard mobile
	 * navigation and user menu.
	 * Every variant runs the full height with the brand on top and notifications
	 * + user at the bottom. Mobile always uses a drawer behind a slim top bar.
	 */
	sidebarVariant?: 'rail' | 'collapsible' | 'rail-labeled' | 'panel';
	/**
	 * How the `collapsible` and `panel` sidebars show a group's pages.
	 * `'expand'` (default): hovering the rail opens the full panel over the
	 * page. `'flyout'`: the Liquid Glass sidebar — the rail is a glass capsule
	 * floating off the window's edges that never widens; a glass lens glides
	 * behind the hovered icon and its name shows beside it, and the current
	 * page is a drop of tinted glass that glides to the new item on a page
	 * change; hovering a group grows its pages out of the icon as a row of
	 * glass tiles (the hovered one magnified, the glass swelling around it)
	 * while everything but the rail dims; the glass catches the pointer's
	 * light. Search opens on hover in a glass card beside the rail, the
	 * account menu is glass, and `alertProps` is not shown (it needs the open
	 * panel).
	 */
	sidebarSubmenu?: 'expand' | 'flyout';
	/**
	 * With `sidebarSubmenu="flyout"` on desktop: hide the glass rail like the
	 * macOS Dock. The page takes the full width, and the rail slides in over it
	 * while the pointer is at the window's left edge or over the rail (its
	 * flyouts, search card and account menu included), or while keyboard focus
	 * is inside it. Default `false`.
	 */
	sidebarAutoHide?: boolean;
	/**
	 * Keep the `collapsible` or `panel` sidebar open: it sits beside the page
	 * at its full width instead of shrinking to a rail that opens on hover.
	 * No effect with `sidebarSubmenu="flyout"` or on phones. Default `false`.
	 */
	sidebarAlwaysExpanded?: boolean;
	/**
	 * Phones (below `md`). `bottom-bar` (default): a bar pinned to the bottom
	 * with Menu (the links drawer), Search, Nexa and the user menu, so the main
	 * actions are one tap away; notifications sit at the top right. `drawer`: a hamburger in the
	 * top bar opening a drawer that holds everything.
	 */
	mobileNavigation?: 'bottom-bar' | 'drawer';
	/**
	 * Pages pinned in the mobile bottom bar between Menu and Nexa, e.g. the
	 * app's main list. One keeps the bar at an even five items with Nexa in
	 * the middle; at most two are shown. Each needs a `path`; it highlights
	 * from `activePath` and navigates through `onLinkClick`.
	 */
	mobileBottomBarLinks?: SidebarLink[];
	/** Brand logo; defaults to the Lumora logo. */
	logo?: React.ReactNode;
	/**
	 * Called when the brand block (app name + logo) is clicked. When omitted
	 * the brand is static. Typical use: navigate to the app's landing page.
	 */
	onBrandClick?: (event: React.MouseEvent<HTMLElement>) => void;
	/**
	 * The app's global search, rendered in the sidebar under the brand and
	 * above the links. When the sidebar is collapsed it becomes a search icon
	 * that expands the sidebar and focuses the first input inside it; on the
	 * fixed narrow rails the icon opens it in a popover.
	 */
	searchComponent?: React.ReactNode;
	/** The rail's search icon, in place of the default magnifier. */
	searchIcon?: React.ReactNode;
	/** The notifications bell's icon, in place of the default. */
	notificationsIcon?: React.ReactNode;
	/**
	 * Letter of the host's search shortcut with ⌘ (Mac) / Ctrl, named in the
	 * collapsed search icon's tooltip. A hint only: the host handles the key.
	 */
	searchShortcut?: string | false;
	/**
	 * Wordmark and default-logo tint, when it should differ from the sidebar
	 * text (e.g. a teal CENTRA over dark-gray links).
	 */
	brandColor?: string;
	/**
	 * Padding around the page content: theme spacing units, a single CSS
	 * length, or per breakpoint. Defaults to 16px on phones and 18px from `md`. Pass `0`
	 * for pages that fill the whole content area. To take a single block (e.g.
	 * a page header) edge to edge while keeping the padding, wrap it in
	 * `FullBleedSection`; the value is also exposed as `--lumora-content-padding`.
	 */
	contentPadding?: ContentPadding;
	/**
	 * Host entries in the user menu, e.g. Settings or "What's New": between
	 * Notifications and Settings in the standard menu, and every row between
	 * Theme and Log out in the `panel` account menu, which has no
	 * built-in Settings. Each runs its `onClick`, or navigates to its `path`
	 * via `onLinkClick`.
	 */
	userMenuItems?: UserMenuItem[];
	/** Surface background of the collapsible sidebar (default '#ffffff'). */
	sidebarBackgroundColor?: string;
	/**
	 * Background of the collapsible sidebar's 60px header block (hamburger +
	 * brand) and the mobile top bar. Defaults to the sidebar surface color, in
	 * which case the brand keeps the sidebar accent tint; setting a custom
	 * background switches the brand to auto-contrast against it.
	 */
	sidebarHeaderBackgroundColor?: string;
	/** Light accent tint for grouped sub-items and hover (collapsible sidebar). */
	groupAccentColor?: string;
	/** Foreground of the highlighted sidebar item (active or hovered); defaults
	 * to auto-contrast from the sidebar accent. */
	activeSidebarForegroundColor?: string;
	enableRefreshToken?: boolean;
	/** Keep the session-check skeleton up instead of the app, to preview it. */
	holdSessionSkeleton?: boolean;
	/**
	 * The page's loading outline for the session-check skeleton's content
	 * area (see LumoraShellSkeleton `content`), so the page that loads next
	 * opens on the same picture. Defaults to a generic outline.
	 */
	sessionSkeletonContent?: React.ReactNode;
	activePath?: string;
	onLinkClick?: (path: string) => void;
	// User (bottom of the sidebar)
	/** Show the user row; clicking it opens settings, dark mode and logout. */
	showProfile?: boolean;
	userName?: string;
	userRole?: string;
	userAvatar?: string;
	/** Shown in the `panel` account menu header, under the name. */
	userEmail?: string;
	onLogout: (error?: Error) => void | Promise<void>;
	/**
	 * Show the Settings entry in the standard user menu. The `panel` account
	 * menu ignores both: give it a Settings row in `userMenuItems` instead.
	 */
	showSettings?: boolean;
	onSettingsClick?: () => void;
	/**
	 * `panel` account menu: makes the user header a link to the profile, with
	 * a "View profile" hint on hover.
	 */
	onProfileClick?: () => void;
	/**
	 * `panel` account menu: a "My AI usage" link beside "View profile", for
	 * the signed-in user's own AI usage page.
	 */
	onAiUsageClick?: () => void;
	/**
	 * `panel` account menu: a short figure after "My AI usage", in the host's
	 * words (e.g. "$12.34 this month").
	 */
	aiUsageCaption?: string;
	/**
	 * `panel` account menu: a short status beside the role, in the host's
	 * words (e.g. "Out of office · 25 Nov – 28 Nov"), drawn as an amber pill.
	 */
	userStatus?: string;
	/**
	 * @deprecated The `panel` account menu no longer has a Settings card;
	 * ignored. Link to a settings page from `userMenuItems` instead.
	 */
	settingsSections?: SettingsSection[];
	/** @deprecated Went with the Settings card; ignored. */
	onSettingsItemClick?: (
		item: SettingsItem,
		section: SettingsSection
	) => void;
	// Notifications (above the user)
	showNotifications?: boolean;
	/**
	 * Unread count for the Notifications tab. The bell badge shows this plus
	 * `whatsNewCount`, since the bell opens the drawer that holds both tabs.
	 */
	notificationCount?: number;
	/**
	 * Content component for the right-side updates drawer; receives `onClose`
	 * and `initialTab`. When provided, the bell opens it on `'notifications'`.
	 */
	NotificationSidebarContent?: React.ComponentType<NotificationSidebarContentProps>;
	/** Unread What's New count: the other half of the bell badge. */
	whatsNewCount?: number;
	/** Bell fallback, used when there is no `NotificationSidebarContent`. */
	onNotificationsClick?: () => void;
	/** @deprecated The `panel` account menu no longer has this entry; ignored. */
	onWhatsNewClick?: () => void;
	// Platform switcher (the sidebar logo)
	/**
	 * Platforms the signed-in user may switch to. With more than one, the
	 * logo becomes a dropdown toggle (marked by a corner notch) listing them;
	 * it replaces `onBrandClick`. Pass only the ones the user can open, or
	 * mark one that is not open yet as `disabled`. A Liquid Glass card with
	 * `sidebarSubmenu="flyout"`.
	 */
	platforms?: LumoraPlatform[];
	/** `key` of the platform in use, ticked in the dropdown. */
	currentPlatformKey?: string;
	/**
	 * Called when a platform is chosen, the current one included (e.g. to go
	 * to its home page). Omitted: another platform's `url` opens in this tab
	 * and the current one just closes the menu.
	 */
	onPlatformSelect?: (platform: LumoraPlatform) => void;
	// User data callback
	onVerify?: (userData: {
		name: string;
		email: string;
		profilePicture: string;
		role: string;
	}) => void;
	// Alert card props
	alertProps?: {
		title?: string;
		message?: string;
		buttonText?: string;
		onButtonClick?: () => void;
		show?: boolean;
	};
	// Styling props
	/**
	 * Inline styles for the shell root, the desktop sidebar and the `<main>`
	 * content area. They were MUI `sx` objects; now plain CSS properties
	 * (a flat `sx` object of CSS properties still works as is). Use the
	 * `*ClassName` props for anything else.
	 */
	style?: React.CSSProperties;
	sidebarStyles?: React.CSSProperties;
	contentStyles?: React.CSSProperties;
	/** Classes for the shell root (beside `style`). */
	className?: string;
	/** Classes for the desktop sidebar container (beside `sidebarStyles`). */
	sidebarClassName?: string;
	/** Classes for the `<main>` content area (beside `contentStyles`). */
	contentClassName?: string;
	/**
	 * Brand accent; the default for the sidebar accent and the logo tint.
	 * Defaults to '#01584f'.
	 */
	accentColor?: string;
	/**
	 * Accent for the sidebar — the solid fill of the highlighted item, shared by
	 * the active item and any item on hover. Defaults to `accentColor`.
	 */
	sidebarAccentColor?: string;
	/**
	 * Fill of the active sidebar item alone, when it should differ from
	 * `sidebarAccentColor` (which also colours the idle icons and text).
	 */
	sidebarActiveBackgroundColor?: string;
	/** The arrow beside a group's icon on the glass rail; defaults to the
	 * icon colour, softened. */
	sidebarGroupArrowColor?: string;
	/**
	 * Idle (inactive) text/icon color for sidebar items, the search icon, the
	 * notifications row and the user row. Defaults to the sidebar accent in
	 * light mode / white on a dark surface.
	 */
	sidebarForegroundColor?: string;
	/** One colour, or `{ light, dark }` so the session skeleton has both (see darkModeSelector). */
	contentBackgroundColor?: ShellColor;
	// Theme mode
	theme?: 'dark' | 'light';
	/**
	 * CSS selector that matches an ancestor while the page is dark, set before the
	 * first paint. The session skeleton then opens in the user's mode on
	 * server-rendered pages instead of flashing `theme`'s default.
	 */
	darkModeSelector?: string;
	/** Show the Dark mode switch in the user menu. */
	showThemeToggler?: boolean;
	onThemeToggle?: () => void;
	// Nexa chat panel
	/** The chat UI, shown while `useChatSidebar().isOpen` is true. */
	GlobalChatSidebar?: React.ComponentType;
	/** Hook (called every render) reporting whether the chat is open. */
	useChatSidebar?: () => { isOpen: boolean };
	/**
	 * `docked` (default): a full-height panel pinned to the right edge, over
	 * the page; the content keeps its full width. Notifications and the user
	 * menu open on top of it. `floating`: a card in a corner instead.
	 * `inline` is the old name for `docked`. On phones the chat fills the
	 * screen either way.
	 */
	chatPanelMode?: 'docked' | 'floating' | 'inline';
	/** Floating card corner: `right` (default) or `left`, beside the sidebar. */
	chatPanelPosition?: 'left' | 'right';
	/** Chat panel width in px (default 420). Full screen on phones. */
	chatPanelWidth?: number;
	/** Called on Esc while the chat is open; usually closes it. */
	onChatClose?: () => void;
	// Assistant (chat) launcher
	/** Show the Nexa assistant launcher. */
	showAssistant?: boolean;
	/**
	 * `sidebar` (default): an "Ask Nexa" button under the brand (an icon on the
	 * collapsed and narrow rails). `floating`: a button in the bottom-right corner.
	 */
	assistantPlacement?: 'sidebar' | 'floating';
	/**
	 * Letter that opens Nexa with ⌘ (Mac) / Ctrl, shown as a hint on the
	 * button. Defaults to 'j'; `false` turns the shortcut off.
	 */
	assistantShortcut?: string | false;
	/** Click handler for the assistant button; typically toggles the chat sidebar. */
	onAssistantClick?: () => void;
	/** Highlight the assistant button while the chat is open. */
	assistantActive?: boolean;
	/** Animate the assistant button's ring/beam — only while a chat is ongoing. */
	assistantBusy?: boolean;
	/**
	 * Name of the assistant in the phone bottom bar: its caption, and
	 * "Ask <name>" for screen readers. Defaults to 'Nexa'.
	 */
	assistantLabel?: string;
	// Session
	/**
	 * The host has already checked the session (e.g. an httpOnly cookie read on
	 * the server) and renders the wrapper only for a signed-in user. The wrapper
	 * then never reads, refreshes or clears stored tokens, never redirects, and
	 * does not call `onVerify`. Default `false`.
	 */
	sessionManagedByHost?: boolean;
	/** API base URL for the axios client. Required unless `sessionManagedByHost`. */
	apiBaseUrl?: string;
	/**
	 * Called when there is no session; keep it stable. Required unless
	 * `sessionManagedByHost`.
	 */
	redirectToLogin?: () => void;
	/**
	 * @deprecated Use `searchComponent`. Still rendered in the search slot
	 * (with `customNavbarProps`) when `searchComponent` is not set.
	 */
	customNavbar?: React.ComponentType<any>;
	/** @deprecated See `customNavbar`. */
	customNavbarProps?: Record<string, any>;
	/** @deprecated Accepted but ignored; there is no header on desktop. */
	showHeader?: boolean;
	/** @deprecated Accepted but ignored; there is no header on desktop. */
	headerStyles?: React.CSSProperties;
	/** @deprecated Accepted but ignored; pass your own `searchComponent`. */
	showSearchbar?: boolean;
	/** @deprecated Accepted but ignored; pass your own `searchComponent`. */
	searchValue?: string;
	/** @deprecated Accepted but ignored; pass your own `searchComponent`. */
	onSearchChange?: (value: string) => void;
	/** @deprecated Accepted but ignored; pass your own `searchComponent`. */
	onSearchSubmit?: (value: string) => void;
	/** @deprecated Accepted but ignored; there is no navbar. */
	navbarBackground?: string;
	/** @deprecated Accepted but ignored; there is no navbar. */
	navbarAccentColor?: string;
	/** @deprecated Accepted but ignored; there is no navbar. */
	rightExtraContent?: Array<{
		key: string;
		name: string;
		role: string;
		avatar?: string;
		onClick?: () => void;
		type: 'profile' | 'divider';
		disabled?: boolean;
		tooltip?: string;
	}>;
	/** @deprecated Accepted but ignored. */
	pageName?: string;
	/** @deprecated Accepted but ignored; the user menu has no account entry. */
	onAccountClick?: () => void;
	/** @deprecated Accepted but ignored; the sidebar has no section title. */
	sidebarSectionTitle?: string;
}

// Runs on the client only; useLayoutEffect warns during server rendering on React 18
const useIsomorphicLayoutEffect =
	typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * LumoraWrapper component provides a consistent layout structure for authenticated pages
 * and handles proactive token refresh to prevent session expiry during active use.
 */
const LumoraWrapper: React.FC<LumoraWrapperProps> = ({
	children,
	sidebarLinks = [],
	secondarySidebarLinks = [],
	appName = 'Dashboard',
	showSidebar = true,
	showSidebarRailTitles = false,
	sidebarVariant = 'rail',
	sidebarSubmenu = 'expand',
	sidebarAutoHide = false,
	sidebarAlwaysExpanded = false,
	mobileNavigation = 'bottom-bar',
	mobileBottomBarLinks,
	logo,
	onBrandClick,
	searchComponent,
	searchIcon,
	notificationsIcon,
	searchShortcut = false,
	brandColor,
	contentPadding = DEFAULT_CONTENT_PADDING,
	userMenuItems,
	sidebarBackgroundColor,
	sidebarHeaderBackgroundColor,
	groupAccentColor,
	activeSidebarForegroundColor,
	enableRefreshToken = false,
	holdSessionSkeleton = false,
	sessionSkeletonContent,
	activePath,
	onLinkClick,
	showProfile = true,
	userName,
	userRole,
	userAvatar,
	userEmail,
	onLogout,
	showSettings = true,
	onSettingsClick,
	onProfileClick,
	onAiUsageClick,
	aiUsageCaption,
	userStatus,
	showNotifications = true,
	notificationCount = 0,
	NotificationSidebarContent,
	whatsNewCount = 0,
	onNotificationsClick,
	platforms,
	currentPlatformKey,
	onPlatformSelect,
	onVerify,
	alertProps,
	style,
	sidebarStyles,
	contentStyles,
	className,
	sidebarClassName,
	contentClassName,
	accentColor,
	sidebarAccentColor,
	sidebarActiveBackgroundColor,
	sidebarGroupArrowColor,
	sidebarForegroundColor,
	contentBackgroundColor,
	theme: themeMode = 'light',
	darkModeSelector,
	showThemeToggler = false,
	onThemeToggle,
	GlobalChatSidebar,
	useChatSidebar,
	chatPanelMode = 'docked',
	chatPanelPosition = 'right',
	chatPanelWidth = 420,
	onChatClose,
	showAssistant = false,
	assistantPlacement = 'sidebar',
	assistantShortcut = 'j',
	onAssistantClick,
	assistantActive = false,
	assistantBusy = false,
	assistantLabel = 'Nexa',
	customNavbar: CustomNavbar,
	customNavbarProps,
	sessionManagedByHost = false,
	redirectToLogin,
	apiBaseUrl
}) => {
	const isMobile = useIsMobile();
	const isDark = themeMode === 'dark';
	const resolvedAccentColor = accentColor ?? '#01584f';
	const resolvedSidebarAccent = sidebarAccentColor ?? resolvedAccentColor;
	const resolvedContentBg = resolveContentBackground(
		typeof contentBackgroundColor === 'object'
			? contentBackgroundColor[themeMode]
			: contentBackgroundColor,
		isDark
	);
	const useCollapsibleSidebar = sidebarVariant === 'collapsible';
	// The collapsible panel with the account menu (PanelSidebar) on desktop;
	// phones get the standard mobile navigation.
	const usePanelSidebar = sidebarVariant === 'panel';
	const panelDesktop = usePanelSidebar && showSidebar && !isMobile;
	// Non-collapsible narrow rail with labels — rendered by CollapsibleSidebar
	// pinned in its shrunk state with captions on.
	const useRailLabeledSidebar = sidebarVariant === 'rail-labeled';
	const rendersCollapsibleComponent =
		useCollapsibleSidebar || useRailLabeledSidebar;
	// Resolved sidebar surface — mirrors CollapsibleSidebar's own default
	// (theme background.paper in dark mode, white in light) so wrapper-level
	// chrome (aside strip, header fallback) can't drift from the component.
	const resolvedSidebarSurface = resolveSidebarSurface(
		sidebarBackgroundColor,
		isDark
	);
	const resolvedSidebarHeaderBg =
		sidebarHeaderBackgroundColor ?? resolvedSidebarSurface;
	// Idle chrome on the sidebar surface: search icon, notifications, user.
	// Always a hex value so the hover tint can be derived from it.
	const sidebarChromeFg =
		sidebarForegroundColor ?? (isDark ? '#ffffff' : resolvedSidebarAccent);
	// Hover / pressed tint for the sidebar chrome: the group tint when the
	// host sets one, else a wash of the idle color
	const sidebarChromeHover =
		groupAccentColor ?? deriveGroupTint(sidebarChromeFg);
	// Header brand tint. With no custom header background the header is part
	// of the sidebar surface, so the brand keeps the idle chrome tint. A custom
	// header background switches to auto-contrast so the brand stays legible.
	const sidebarHeaderFg = sidebarHeaderBackgroundColor
		? getContrastText(resolvedSidebarHeaderBg)
		: sidebarChromeFg;
	// Default logo via a CSS mask so it can be tinted per surface. Consumers
	// can pass their own `logo` node instead.
	const renderMaskLogo = (tint: string) => (
		<div
			role='img'
			aria-label={`${appName} logo`}
			className='lw:size-7 lw:shrink-0'
			style={{
				backgroundColor: tint,
				maskImage: 'url(/lumora-logo.svg)',
				maskRepeat: 'no-repeat',
				maskPosition: 'center',
				maskSize: 'contain',
				WebkitMaskImage: 'url(/lumora-logo.svg)',
				WebkitMaskRepeat: 'no-repeat',
				WebkitMaskPosition: 'center',
				WebkitMaskSize: 'contain'
			}}
		/>
	);
	const resolvedBrandColor = brandColor ?? sidebarHeaderFg;
	// Platform switcher: with more than one platform the logo is its toggle
	const [platformAnchor, setPlatformAnchor] = useState<HTMLElement | null>(
		null
	);
	const hasPlatformMenu = (platforms?.length ?? 0) > 1;
	const closePlatformMenu = useCallback(() => setPlatformAnchor(null), []);
	const selectPlatform = (platform: LumoraPlatform) => {
		setPlatformAnchor(null);
		if (onPlatformSelect) {
			onPlatformSelect(platform);
		} else if (platform.key !== currentPlatformKey && platform.url) {
			window.location.assign(platform.url);
		}
	};
	// Hover-open only where the rail never widens (a widening rail slides the trigger
	// out from under the pointer and closes the footer menu as it shrinks); not on phones
	const railNeverWidens =
		!isMobile &&
		(usesFlyoutSubmenu(sidebarSubmenu, sidebarVariant) ||
			!(useCollapsibleSidebar || usePanelSidebar));
	const withPlatformMenu = (mark: React.ReactNode) =>
		hasPlatformMenu ? (
			<PlatformSwitcherLogo
				anchorEl={platformAnchor}
				onClose={closePlatformMenu}
				onOpen={setPlatformAnchor}
				hoverOpen={railNeverWidens}
				platforms={platforms!}
				currentKey={currentPlatformKey}
				onSelect={selectPlatform}
				accentColor={resolvedAccentColor}
				// The glass rail's dropdown is glass too
				glass={
					sidebarSubmenu === 'flyout' &&
					(useCollapsibleSidebar || usePanelSidebar) &&
					!isMobile
				}
			>
				{mark}
			</PlatformSwitcherLogo>
		) : (
			mark
		);
	const brandClick = hasPlatformMenu
		? (event: React.MouseEvent<HTMLElement>) =>
				setPlatformAnchor(event.currentTarget)
		: onBrandClick;
	const brandMenuOpen = hasPlatformMenu ? Boolean(platformAnchor) : undefined;
	const headerLogo = withPlatformMenu(
		logo ?? renderMaskLogo(resolvedBrandColor)
	);
	const railLogo = withPlatformMenu(
		logo ?? renderMaskLogo(brandColor ?? sidebarChromeFg)
	);
	// The collapsible and panel sidebars are always a rail; hovering opens the
	// full panel over the page, so the content never moves.
	const hoverSidebar = useHoverExpand();
	// Flyout submenus: the rail stays a rail, and groups open beside it
	const useFlyoutSubmenu = usesFlyoutSubmenu(sidebarSubmenu, sidebarVariant);
	const sidebarPinned = usesPinnedSidebar(
		sidebarAlwaysExpanded,
		sidebarSubmenu,
		sidebarVariant
	);
	const sidebarCollapsed =
		useFlyoutSubmenu || !(sidebarPinned || hoverSidebar.expanded);
	const autoHideRail =
		showSidebar &&
		!isMobile &&
		usesAutoHideRail(sidebarAutoHide, sidebarSubmenu, sidebarVariant);
	const edgeReveal = useEdgeReveal(autoHideRail);
	// What the rail's top content (Nexa, search) looks like while collapsed:
	// it expands the panel, or — with nothing to expand — opens a popover.
	const collapsedTopMode = useFlyoutSubmenu ? 'popover' : 'expand';
	// The floating glass rail: the capsule draws the surface, so the
	// sidebar inside it is see-through (a set header colour still applies).
	const railWidthPx = useFlyoutSubmenu
		? FLOATING_RAIL_WIDTH_PX
		: COLLAPSIBLE_COLLAPSED_WIDTH_PX;
	const railSurface = useFlyoutSubmenu
		? 'transparent'
		: resolvedSidebarSurface;
	const railHeaderBg =
		useFlyoutSubmenu && !sidebarHeaderBackgroundColor
			? 'transparent'
			: resolvedSidebarHeaderBg;
	// Set when the collapsed rail's search icon expands the sidebar, so the
	// search field takes focus once it is rendered at full width.
	const [focusSearch, setFocusSearch] = useState(false);
	const clearFocusSearch = useCallback(() => setFocusSearch(false), []);
	// Keep sidebar, drawer paper width and main `calc(100% - …)` in sync.
	const desktopSidebarWidthPx = getDesktopSidebarWidthPx({
		showSidebar,
		isMobile,
		sidebarVariant,
		sidebarSubmenu,
		sidebarAutoHide,
		sidebarAlwaysExpanded
	});
	const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
	const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
	const useBottomBar = isMobile && mobileNavigation === 'bottom-bar';
	// Room the bottom bar takes, including the phone's home-indicator inset
	const bottomBarSpace = `calc(${MOBILE_BOTTOM_NAV_HEIGHT_PX}px + env(safe-area-inset-bottom, 0px))`;
	// Updates drawer; `tab` is what the host content should show.
	const [updatesDrawer, setUpdatesDrawer] = useState<{
		open: boolean;
		tab: UpdatesTab;
	}>({ open: false, tab: 'notifications' });
	const closeUpdates = () =>
		setUpdatesDrawer(prev => ({ ...prev, open: false }));
	const hasUpdatesDrawer =
		showNotifications && Boolean(NotificationSidebarContent);
	// The shell root: the drawer measures the desktop sidebar inside it.
	const shellRef = useRef<HTMLDivElement>(null);
	// Beside the sidebar on desktop; null keeps the drawer on the right.
	const [updatesPlacement, setUpdatesPlacement] =
		useState<UpdatesDrawerPlacement | null>(null);
	const measureUpdatesPlacement = useCallback(() => {
		const next = isMobile
			? null
			: measureUpdatesDrawerPlacement(shellRef.current);
		// Resize fires often; keep the old object when nothing moved
		setUpdatesPlacement(prev =>
			prev &&
			next &&
			prev.left === next.left &&
			prev.top === next.top &&
			prev.height === next.height
				? prev
				: next
		);
	}, [isMobile]);
	// The sidebar's box changes with the window, so follow it while open.
	// Re-measure on every change of layout too (the sidebar may have just
	// mounted or unmounted when the breakpoint flipped).
	useEffect(() => {
		if (!updatesDrawer.open) return;
		measureUpdatesPlacement();
		window.addEventListener('resize', measureUpdatesPlacement);
		return () =>
			window.removeEventListener('resize', measureUpdatesPlacement);
	}, [updatesDrawer.open, measureUpdatesPlacement]);
	// Opens the updates drawer on a tab, over any mobile sheet that is open
	const openUpdates = (tab: UpdatesTab) => {
		setMobileSidebarOpen(false);
		setMobileSearchOpen(false);
		measureUpdatesPlacement();
		setUpdatesDrawer({ open: true, tab });
	};
	// The bell opens the drawer on a hover too (mouse only)
	const bellHover = useHoverPopup({
		open: updatesDrawer.open,
		onOpen: () => openUpdates('notifications'),
		onClose: closeUpdates
	});
	const notificationsTriggerProps = hasUpdatesDrawer
		? bellHover.triggerProps
		: undefined;
	// A hover-opened drawer stands in for the rail: keep the rail shown under it
	const railShown =
		edgeReveal.shown ||
		(autoHideRail && updatesDrawer.open && bellHover.openedByHover);
	// When the rail hides, close what it opened (platform menu, flyouts,
	// search card, account menu): remounting its contents resets their state.
	// The updates drawer is the shell's and stays open in the rail's place.
	const [railGeneration, setRailGeneration] = useState(0);
	const [railWasShown, setRailWasShown] = useState(railShown);
	if (railWasShown !== railShown) {
		setRailWasShown(railShown);
		if (!railShown) {
			setRailGeneration(generation => generation + 1);
			setPlatformAnchor(null);
		}
	}
	const [isCheckingSession, setIsCheckingSession] = useState(true);
	const [hasSession, setHasSession] = useState(false);
	const chatSidebarHook = useChatSidebar?.();
	const isChatOpen = chatSidebarHook?.isOpen ?? false;
	// `inline` is the old name for `docked`
	const chatVariant = chatPanelMode === 'floating' ? 'floating' : 'docked';
	// The docked chat lies over the page; a floating Nexa button moves left of it
	const dockedChatOffsetPx =
		chatVariant === 'docked' && isChatOpen && GlobalChatSidebar && !isMobile
			? chatPanelWidth
			: 0;
	const onVerifyRef = useRef(onVerify);
	const hasLoadedUserDataRef = useRef(false);

	const axiosClient = useMemo(
		() =>
			sessionManagedByHost ? null : createAxiosClient(apiBaseUrl ?? ''),
		[apiBaseUrl, sessionManagedByHost]
	);

	useEffect(() => {
		onVerifyRef.current = onVerify;
	}, [onVerify]);

	// ⌘/Ctrl + letter opens Nexa. Read the handler through a ref so the
	// listener is not re-bound on every render.
	const onAssistantClickRef = useRef(onAssistantClick);
	onAssistantClickRef.current = onAssistantClick;
	const shortcutKey =
		showAssistant && assistantShortcut
			? assistantShortcut.toLowerCase()
			: null;
	useEffect(() => {
		if (!shortcutKey) {
			return undefined;
		}
		const onKeyDown = (event: KeyboardEvent) => {
			if (
				(event.metaKey || event.ctrlKey) &&
				!event.altKey &&
				!event.shiftKey &&
				event.key.toLowerCase() === shortcutKey &&
				onAssistantClickRef.current
			) {
				event.preventDefault();
				onAssistantClickRef.current();
			}
		};
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, [shortcutKey]);

	// The host owns logout (API call + clearing tokens); an async handler's
	// rejection is logged here so it never surfaces as an unhandled rejection.
	const handleLogout = (error?: Error) => {
		const result = onLogout(error);
		if (result instanceof Promise) {
			result.catch((logoutError: unknown) => {
				console.error('Error in logout handler:', logoutError);
			});
		}
	};

	// Session checking: validate that user has a refresh token and user data before rendering.
	// Before the first paint, so a wrapper mounted in the browser (a client navigation in from a
	// login or callback page) never shows its skeleton for a frame between theirs and the app.
	useIsomorphicLayoutEffect(() => {
		if (sessionManagedByHost) {
			setHasSession(true);
			setIsCheckingSession(false);
			return;
		}

		const checkSession = () => {
			try {
				const { isAuthenticated: authenticated } = isAuthenticated();

				if (!authenticated) {
					// No valid tokens found, clear all tokens and redirect to login
					console.log('No session found, redirecting to login');
					clearAuthTokens();
					redirectToLogin?.();
					return;
				}

				// Load the stored user once and hand it to the host
				if (!hasLoadedUserDataRef.current) {
					const { user, error: userError } = getCurrentUser();

					if (user && !userError) {
						const parsedUserData = {
							name: user.name || '',
							email: user.email || '',
							profilePicture: user.profilePicture || '',
							role: user.role || ''
						};
						hasLoadedUserDataRef.current = true;
						// Read through a ref so a new callback identity does not re-run the check
						onVerifyRef.current?.(parsedUserData);
					} else if (userError) {
						console.error('Error getting user data:', userError);
					}
				}

				setHasSession(true);
			} catch (error) {
				console.error('Error checking session:', error);
				// On error, clear tokens and redirect to login for safety
				clearAuthTokens();
				redirectToLogin?.();
			} finally {
				setIsCheckingSession(false);
			}
		};

		checkSession();
	}, [redirectToLogin, sessionManagedByHost]);

	// Proactive check on mount; refreshes during use are handled by the
	// axios client's 401 interceptor.
	useEffect(() => {
		if (!enableRefreshToken || !axiosClient) {
			return;
		}

		validateAndRefreshTokens(axiosClient, redirectToLogin);
	}, [enableRefreshToken, axiosClient]);

	if (isCheckingSession || holdSessionSkeleton) {
		return (
			<LumoraShellSkeleton
				theme={themeMode}
				darkModeSelector={darkModeSelector}
				sidebarVariant={sidebarVariant}
				sidebarSubmenu={sidebarSubmenu}
				sidebarAutoHide={sidebarAutoHide}
				sidebarAlwaysExpanded={sidebarAlwaysExpanded}
				showSidebar={showSidebar}
				contentPadding={contentPadding}
				sidebarBackgroundColor={sidebarBackgroundColor}
				contentBackgroundColor={contentBackgroundColor}
				content={sessionSkeletonContent}
			/>
		);
	}

	// Unreachable in practice (we redirect), but never render without a session
	if (!hasSession) {
		return null;
	}

	const searchNode =
		searchComponent ??
		(CustomNavbar ? <CustomNavbar {...customNavbarProps} /> : null);
	const openNotifications =
		NotificationSidebarContent && (() => openUpdates('notifications'));
	// The bell opens the drawer, which holds both tabs, so its badge counts
	// both.
	const bellCount = notificationCount + whatsNewCount;
	// Notifications + user; `compact` for the collapsed and narrow rails.
	const footerProps: Omit<
		SidebarFooterProps,
		'compact' | 'color' | 'hoverColor'
	> = {
		avatarColor: resolvedSidebarAccent,
		// The standard menu only runs `onClick`, so path rows navigate here.
		menuItems: userMenuItems?.map(item =>
			item.onClick || !item.path
				? item
				: { ...item, onClick: () => onLinkClick?.(item.path!) }
		),
		showNotifications,
		notificationCount,
		whatsNewCount,
		onNotificationsClick: openNotifications,
		notificationsTriggerProps,
		notificationsOpen: updatesDrawer.open,
		showProfile,
		userName,
		userRole,
		userAvatar,
		showSettings,
		onSettingsClick,
		showThemeToggler,
		theme: themeMode,
		onThemeToggle,
		onLogout: handleLogout
	};
	const renderFooter = (compact: boolean, hoverOpen = false) => (
		<SidebarFooter
			{...footerProps}
			compact={compact}
			hoverOpen={hoverOpen}
			color={sidebarChromeFg}
			hoverColor={sidebarChromeHover}
		/>
	);
	const shortcutKeys = shortcutKey
		? [isApplePlatform() ? '⌘' : 'Ctrl', shortcutKey.toUpperCase()]
		: undefined;
	const renderAssistant = (compact: boolean) =>
		showAssistant && assistantPlacement === 'sidebar' ? (
			<AssistantButton
				variant={compact ? 'sidebar-icon' : 'sidebar'}
				onClick={onAssistantClick}
				active={assistantActive}
				busy={assistantBusy}
				shortcutKeys={shortcutKeys}
				accentColor={sidebarChromeFg}
			/>
		) : null;
	const searchShortcutKeys = searchShortcut
		? [isApplePlatform() ? '⌘' : 'Ctrl', searchShortcut.toUpperCase()]
		: undefined;
	const renderSearch = (mode: 'full' | 'expand' | 'popover') =>
		searchNode ? (
			<SidebarSearch
				search={searchNode}
				icon={searchIcon}
				mode={mode}
				onExpand={() => {
					hoverSidebar.pin();
					setFocusSearch(true);
				}}
				autoFocus={focusSearch}
				onAutoFocused={clearFocusSearch}
				color={sidebarChromeFg}
				hoverColor={sidebarChromeHover}
				shortcutKeys={searchShortcutKeys}
			/>
		) : null;
	// Under the brand: Ask Nexa, then the host's search
	const renderTopContent = (mode: 'full' | 'expand' | 'popover') => {
		const assistant = renderAssistant(mode !== 'full');
		const search = renderSearch(mode);
		return assistant || search ? (
			<div
				className={cn(
					'lw:flex lw:flex-col',
					mode === 'full' ? 'lw:items-stretch' : 'lw:items-center'
				)}
				style={{ gap: useFlyoutSubmenu ? FLOATING_RAIL_GAP_PX : 12 }}
			>
				{assistant}
				{/* On the glass rail a hairline sets Nexa apart from search, in
				    the footer divider's tint */}
				{useFlyoutSubmenu && assistant && search ? (
					<div
						role='separator'
						className='lw:w-full lw:border-t lw:border-solid'
						style={{
							borderTopColor: deriveGroupTint(sidebarChromeFg)
						}}
					/>
				) : null}
				{search}
			</div>
		) : undefined;
	};
	// The collapsible and rail-labeled variants both render CollapsibleSidebar;
	// rail-labeled is pinned shrunk with captions.
	const renderCollapsibleSidebar = () => (
		<CollapsibleSidebar
			mainLinks={sidebarLinks}
			secondaryLinks={secondarySidebarLinks}
			activePath={activePath}
			onLinkClick={onLinkClick}
			showHeaderBar={useCollapsibleSidebar}
			logo={headerLogo}
			title={appName}
			onBrandClick={brandClick}
			brandMenuOpen={brandMenuOpen}
			brandColor={resolvedBrandColor}
			headerBackgroundColor={
				useCollapsibleSidebar ? railHeaderBg : undefined
			}
			headerForegroundColor={
				useCollapsibleSidebar ? sidebarHeaderFg : undefined
			}
			activeAccentColor={resolvedSidebarAccent}
			activeBackgroundColor={sidebarActiveBackgroundColor}
			groupArrowColor={sidebarGroupArrowColor}
			groupAccentColor={groupAccentColor}
			activeForegroundColor={activeSidebarForegroundColor}
			foregroundColor={sidebarForegroundColor}
			surfaceBackgroundColor={railSurface}
			// The rail is see-through inside its capsule; the flyout is not
			flyoutSurfaceColor={resolvedSidebarSurface}
			collapsed={useRailLabeledSidebar || sidebarCollapsed}
			showLabels={useRailLabeledSidebar}
			expandedWidth={COLLAPSIBLE_EXPANDED_WIDTH_PX}
			collapsedWidth={
				useRailLabeledSidebar ? RAIL_LABELED_WIDTH_PX : railWidthPx
			}
			topContent={renderTopContent(
				useRailLabeledSidebar
					? 'popover'
					: sidebarCollapsed
						? collapsedTopMode
						: 'full'
			)}
			footer={renderFooter(
				useRailLabeledSidebar || sidebarCollapsed,
				railNeverWidens
			)}
			submenuMode={useFlyoutSubmenu ? 'flyout' : 'inline'}
		/>
	);
	// The collapsible and panel variants: the page keeps the rail's width and
	// the open panel lays over it, lifted by a shadow. The contents switch to
	// their open (or rail) layout at once and the panel's clipped edge slides
	// over them, so opening reveals finished rows instead of reflowing them.
	const renderHoverSidebar = (content: React.ReactNode) =>
		useFlyoutSubmenu ? renderGlassRail(content) : renderHoverPanel(content);
	// Flyout submenus: the rail is a capsule of liquid glass floating over
	// the page background, inset from the window's edges. The glass is its
	// own layer under the rail, so its highlight never washes over icons.
	// Auto-hide: the aside floats over the page and lets the pointer through,
	// except on the edge strip and the shown rail.
	const renderGlassRail = (content: React.ReactNode) => (
		<aside
			{...(autoHideRail ? edgeReveal.rootProps : {})}
			data-auto-hide={autoHideRail ? 'true' : undefined}
			data-shown={autoHideRail ? String(railShown) : undefined}
			className={cn(
				// Above the page, including its sticky app bars
				'lw:top-0 lw:h-screen',
				autoHideRail
					? // and above dialogs (1300), so a modal never covers the
						// edge; under menus, popovers and toasts (1400)
						'lw:pointer-events-none lw:fixed lw:left-0 lw:z-[1350]'
					: 'lw:sticky lw:z-[1101] lw:shrink-0 lw:self-start'
			)}
			style={
				autoHideRail
					? { width: AUTO_HIDE_RAIL_WIDTH_PX }
					: {
							width: desktopSidebarWidthPx,
							minWidth: desktopSidebarWidthPx,
							backgroundColor: resolvedContentBg
						}
			}
		>
			{autoHideRail && (
				<div
					data-testid='sidebar-edge-reveal'
					aria-hidden='true'
					className='lw:pointer-events-auto lw:absolute lw:inset-y-0 lw:left-0'
					style={{ width: AUTO_HIDE_EDGE_PX }}
				/>
			)}
			{autoHideRail && (
				<div
					ref={edgeReveal.glowRef as React.RefObject<HTMLDivElement>}
					data-testid='sidebar-edge-glow'
					data-visible={String(edgeReveal.nearEdge && !railShown)}
					aria-hidden='true'
					className='lw:pointer-events-none lw:absolute lw:inset-y-0 lw:left-0 lw:transition-opacity lw:duration-200 lw:ease-[ease]'
					style={
						{
							'--edge-glow-y': '50%',
							width: AUTO_HIDE_GLOW_PX,
							// A pool of light at the edge, where the pointer is
							background: `radial-gradient(${AUTO_HIDE_GLOW_PX}px ${AUTO_HIDE_GLOW_HALF_HEIGHT_PX}px at 0 var(--edge-glow-y), ${withAlpha(sidebarChromeFg, isDark ? 0.5 : 0.4)}, ${withAlpha(sidebarChromeFg, 0)})`,
							opacity: edgeReveal.nearEdge && !railShown ? 1 : 0
						} as React.CSSProperties
					}
				>
					{/* And a bright line along the edge beside it */}
					<span
						className='lw:absolute lw:inset-y-0 lw:left-0 lw:w-[3px]'
						style={{
							background: `linear-gradient(180deg, transparent calc(var(--edge-glow-y) - ${AUTO_HIDE_GLOW_HALF_HEIGHT_PX}px), ${withAlpha(sidebarChromeFg, isDark ? 0.95 : 0.85)} var(--edge-glow-y), transparent calc(var(--edge-glow-y) + ${AUTO_HIDE_GLOW_HALF_HEIGHT_PX}px))`
						}}
					/>
				</div>
			)}
			<div
				data-testid='sidebar-hover-panel'
				data-expanded='false'
				data-glass='true'
				data-rail-surface=''
				className={cn(
					'lw:absolute lw:flex lw:flex-col',
					autoHideRail && REDUCED_MOTION_FADE_FAST,
					sidebarClassName
				)}
				style={{
					top: FLOATING_RAIL_GUTTER_PX,
					bottom: FLOATING_RAIL_GUTTER_PX,
					left: FLOATING_RAIL_GUTTER_PX,
					width: FLOATING_RAIL_WIDTH_PX,
					borderRadius: FLOATING_RAIL_RADIUS_PX,
					...(autoHideRail && {
						pointerEvents: railShown ? 'auto' : 'none',
						opacity: railShown ? 1 : 0,
						transform: railShown
							? 'none'
							: `translateX(calc(-100% - ${2 * FLOATING_RAIL_GUTTER_PX}px))`,
						transition: AUTO_HIDE_TRANSITION
					}),
					...sidebarStyles
				}}
			>
				<GlassLayer
					isDark={isDark}
					solid={resolvedSidebarSurface}
					className='lw:absolute lw:inset-0'
					style={{ borderRadius: 'inherit' }}
				/>
				<div
					key={railGeneration}
					className='lw:relative lw:flex lw:min-h-0 lw:flex-auto lw:flex-col lw:overflow-hidden'
					style={{ borderRadius: 'inherit' }}
				>
					{content}
				</div>
			</div>
		</aside>
	);
	const renderHoverPanel = (content: React.ReactNode) => (
		<aside
			// Above the page, including its sticky app bars
			className='lw:sticky lw:top-0 lw:z-[1101] lw:h-screen lw:shrink-0 lw:self-start'
			style={{
				width: desktopSidebarWidthPx,
				minWidth: desktopSidebarWidthPx
			}}
		>
			<div
				{...(useFlyoutSubmenu ? {} : hoverSidebar.rootProps)}
				data-testid='sidebar-hover-panel'
				data-expanded={sidebarCollapsed ? 'false' : 'true'}
				// Flex column so the sidebar shrinks to fit siblings (the
				// alert card) instead of pushing them off-screen.
				className={cn(
					'lw:absolute lw:top-0 lw:left-0 lw:flex lw:h-full lw:flex-col lw:overflow-hidden lw:border-r lw:border-solid lw:border-border',
					sidebarClassName
				)}
				style={{
					width: sidebarCollapsed
						? COLLAPSIBLE_COLLAPSED_WIDTH_PX
						: COLLAPSIBLE_EXPANDED_WIDTH_PX,
					backgroundColor: resolvedSidebarSurface,
					boxShadow:
						sidebarCollapsed || sidebarPinned
							? 'none'
							: `4px 0 24px rgba(0, 0, 0, ${isDark ? 0.5 : 0.12})`,
					transition: HOVER_PANEL_TRANSITION,
					...sidebarStyles
				}}
			>
				{content}
			</div>
		</aside>
	);
	const contentPaddingVars = resolveContentPadding(contentPadding);

	// Never beside a sidebar that is no longer there, even before a re-measure
	// The auto-hiding rail slides away once the pointer leaves it for the
	// drawer, so the drawer takes its place; a hover-opened one sits beside the
	// rail instead, leaving the bell under the pointer
	const drawerPlacement =
		isMobile || !updatesPlacement
			? null
			: autoHideRail && !bellHover.openedByHover
				? { ...updatesPlacement, left: FLOATING_RAIL_GUTTER_PX }
				: updatesPlacement;

	return (
		<ShellThemeContext.Provider value={themeMode}>
			{/* The glass's pointer light and glow take the sidebar accent */}
			<GlassAccentContext.Provider value={resolvedSidebarAccent}>
				<SidebarSurfaceContext.Provider value={resolvedSidebarSurface}>
					<NotificationIconContext.Provider value={notificationsIcon}>
						<div
							ref={shellRef}
							// The shell's tokens and scoped resets (styles.css),
							// in the mode of the `theme` prop
							data-lw-scope=''
							data-lw-theme={themeMode}
							className={cn('lw:flex lw:min-h-screen', className)}
							style={style}
						>
							{isMobile && (
								<MobileTopBar
									height={MOBILE_BAR_HEIGHT_PX}
									// With the bottom bar, the drawer opens from its Menu item
									onMenuClick={
										showSidebar && !useBottomBar
											? () => setMobileSidebarOpen(true)
											: undefined
									}
									appName={appName}
									logo={headerLogo}
									onBrandClick={brandClick}
									brandMenuOpen={brandMenuOpen}
									background={resolvedSidebarHeaderBg}
									color={sidebarHeaderFg}
									brandColor={resolvedBrandColor}
									endContent={
										showNotifications ? (
											<NotificationBell
												count={bellCount}
												onClick={openNotifications}
												color={sidebarHeaderFg}
												hoverColor={sidebarChromeHover}
												tooltipPlacement='bottom'
												testId='mobile-notifications'
											/>
										) : undefined
									}
								/>
							)}

							{/* Desktop Sidebar — rail-labeled variant: a fixed narrow rail
				    with captions, rendered by CollapsibleSidebar. */}
							{showSidebar &&
								!isMobile &&
								useRailLabeledSidebar && (
									<aside
										// Flex column so the rail shrinks inside the viewport.
										className={cn(
											'lw:sticky lw:top-0 lw:z-[2] lw:flex lw:h-screen lw:shrink-0 lw:flex-col lw:self-start lw:border-r lw:border-solid lw:border-border',
											sidebarClassName
										)}
										style={{
											width: desktopSidebarWidthPx,
											minWidth: desktopSidebarWidthPx,
											...sidebarStyles
										}}
									>
										{renderCollapsibleSidebar()}
									</aside>
								)}

							{/* Desktop Sidebar — collapsible variant: the rail that opens
				    over the page on hover. */}
							{showSidebar &&
								!isMobile &&
								useCollapsibleSidebar &&
								renderHoverSidebar(
									<>
										{renderCollapsibleSidebar()}
										{alertProps?.show &&
											!sidebarCollapsed && (
												<CardAlert {...alertProps} />
											)}
									</>
								)}

							{/* Desktop Sidebar — panel variant: the collapsible variant with
				    the account menu (profile, host menu items). */}
							{panelDesktop &&
								renderHoverSidebar(
									<>
										<PanelSidebar
											mainLinks={sidebarLinks}
											secondaryLinks={
												secondarySidebarLinks
											}
											activePath={activePath}
											onLinkClick={onLinkClick}
											logo={headerLogo}
											title={appName}
											onBrandClick={brandClick}
											brandMenuOpen={brandMenuOpen}
											brandColor={resolvedBrandColor}
											headerBackgroundColor={railHeaderBg}
											headerForegroundColor={
												sidebarHeaderFg
											}
											activeAccentColor={
												resolvedSidebarAccent
											}
											activeBackgroundColor={
												sidebarActiveBackgroundColor
											}
											groupArrowColor={
												sidebarGroupArrowColor
											}
											groupAccentColor={groupAccentColor}
											activeForegroundColor={
												activeSidebarForegroundColor
											}
											foregroundColor={
												sidebarForegroundColor
											}
											surfaceBackgroundColor={railSurface}
											// The rail is see-through inside its capsule; the flyout is not
											flyoutSurfaceColor={
												resolvedSidebarSurface
											}
											collapsed={sidebarCollapsed}
											expandedWidth={
												COLLAPSIBLE_EXPANDED_WIDTH_PX
											}
											collapsedWidth={railWidthPx}
											topContent={renderTopContent(
												sidebarCollapsed
													? collapsedTopMode
													: 'full'
											)}
											submenuMode={
												useFlyoutSubmenu
													? 'flyout'
													: 'inline'
											}
											// Footer + account menu
											color={sidebarChromeFg}
											hoverColor={sidebarChromeHover}
											avatarColor={resolvedSidebarAccent}
											showProfile={showProfile}
											userName={userName}
											userEmail={userEmail}
											userRole={userRole}
											userAvatar={userAvatar}
											showNotifications={
												showNotifications
											}
											notificationCount={
												notificationCount
											}
											// The drawer wins when the host provides content;
											// otherwise fall back to the plain callbacks.
											onNotificationsClick={
												hasUpdatesDrawer
													? openNotifications
													: onNotificationsClick
											}
											notificationsTriggerProps={
												notificationsTriggerProps
											}
											notificationsOpen={
												updatesDrawer.open
											}
											whatsNewCount={whatsNewCount}
											onProfileClick={onProfileClick}
											onAiUsageClick={onAiUsageClick}
											aiUsageCaption={aiUsageCaption}
											userStatus={userStatus}
											menuItems={userMenuItems}
											onLogout={handleLogout}
											theme={themeMode}
											showThemeToggler={showThemeToggler}
											onThemeToggle={onThemeToggle}
										/>
										{alertProps?.show &&
											!sidebarCollapsed && (
												<CardAlert {...alertProps} />
											)}
									</>
								)}

							{/* Desktop Sidebar — fixed rail variant */}
							{showSidebar &&
								!isMobile &&
								!rendersCollapsibleComponent &&
								!usePanelSidebar && (
									// The fixed rail: a permanent drawer, its column fixed
									// to the window's left edge
									<div
										data-slot='rail-drawer'
										className={cn(
											'lw:z-[2] lw:shrink-0',
											sidebarClassName
										)}
										style={{
											width: desktopSidebarWidthPx,
											...sidebarStyles
										}}
									>
										<aside
											data-slot='rail-drawer-paper'
											className='lw:fixed lw:top-0 lw:left-0 lw:z-[1200] lw:flex lw:h-full lw:flex-col lw:overflow-y-auto lw:px-3 lw:pt-4'
											style={{
												width: desktopSidebarWidthPx,
												backgroundColor:
													resolvedContentBg
											}}
										>
											<div className='lw:mb-3 lw:flex lw:justify-center'>
												<Brand
													logo={railLogo}
													appName={appName}
													onClick={brandClick}
													menuOpen={brandMenuOpen}
													color={
														brandColor ??
														sidebarChromeFg
													}
													testId='sidebar-header-brand'
												/>
											</div>
											{renderTopContent('popover')}
											<div className='lw:mt-2 lw:flex lw:min-h-0 lw:flex-auto lw:flex-col lw:overflow-y-auto'>
												<MenuContent
													mainLinks={sidebarLinks}
													secondaryLinks={
														secondarySidebarLinks
													}
													activePath={activePath}
													onLinkClick={onLinkClick}
													accentColor={
														resolvedSidebarAccent
													}
													surfaceBackgroundColor={
														resolvedContentBg
													}
													railShowTitles={
														showSidebarRailTitles
													}
												/>
												{alertProps?.show && (
													<CardAlert
														{...alertProps}
													/>
												)}
											</div>
											<div className='lw:py-3'>
												{renderFooter(
													true,
													railNeverWidens
												)}
											</div>
										</aside>
									</div>
								)}

							{/* Mobile: the links, in the same sidebar as desktop (expanded).
				    Bottom-bar mode: a sheet rising from the bottom, within thumb
				    reach. Drawer mode: a left drawer that also holds Nexa, search
				    and the user. */}
							{showSidebar && isMobile && (
								<Sheet
									open={mobileSidebarOpen}
									onOpenChange={setMobileSidebarOpen}
								>
									<SheetContent
										side={useBottomBar ? 'bottom' : 'left'}
										aria-label='Navigation'
										srTitle='Navigation'
										// Above the mobile bars, as MUI's drawer + 1
										overlayClassName='lw:z-[1201]'
										className={cn(
											'lw:z-[1201] lw:overflow-y-auto lw:border-0',
											useBottomBar
												? 'lw:max-h-[min(80vh,640px)] lw:rounded-t-2xl lw:pb-[env(safe-area-inset-bottom,0px)]'
												: 'lw:max-w-[85vw]'
										)}
										style={{
											backgroundColor:
												resolvedSidebarSurface
										}}
									>
										{useBottomBar && (
											// Grab handle, marking the sheet as one that closes downwards
											<div
												aria-hidden='true'
												className='lw:mx-auto lw:mt-2 lw:mb-1 lw:h-1 lw:w-9 lw:shrink-0 lw:rounded-[2px] lw:bg-border'
											/>
										)}
										<CollapsibleSidebar
											mainLinks={sidebarLinks}
											secondaryLinks={
												secondarySidebarLinks
											}
											activePath={activePath}
											onLinkClick={path => {
												onLinkClick?.(path);
												setMobileSidebarOpen(false);
											}}
											// A row action (e.g. a request popup) opens over the page
											onLinkAction={() =>
												setMobileSidebarOpen(false)
											}
											collapsed={false}
											expandedWidth={
												useBottomBar
													? '100%'
													: MOBILE_DRAWER_WIDTH_PX
											}
											activeAccentColor={
												resolvedSidebarAccent
											}
											activeBackgroundColor={
												sidebarActiveBackgroundColor
											}
											groupArrowColor={
												sidebarGroupArrowColor
											}
											groupAccentColor={groupAccentColor}
											activeForegroundColor={
												activeSidebarForegroundColor
											}
											foregroundColor={
												sidebarForegroundColor
											}
											surfaceBackgroundColor={
												resolvedSidebarSurface
											}
											topInsetPx={useBottomBar ? 8 : 0}
											topContent={
												useBottomBar
													? undefined
													: renderTopContent('full')
											}
											footer={
												useBottomBar
													? undefined
													: renderFooter(false)
											}
										/>
										{alertProps?.show && (
											<CardAlert {...alertProps} />
										)}
									</SheetContent>
								</Sheet>
							)}

							{useBottomBar && searchNode && (
								<MobileSearchSheet
									open={mobileSearchOpen}
									onClose={() => setMobileSearchOpen(false)}
									search={searchNode}
								/>
							)}

							{useBottomBar && (
								<MobileBottomNav
									{...footerProps}
									pinnedLinks={mobileBottomBarLinks}
									activePath={activePath}
									onLinkClick={onLinkClick}
									onMenuClick={
										showSidebar
											? () => setMobileSidebarOpen(true)
											: undefined
									}
									menuOpen={mobileSidebarOpen}
									onSearchClick={
										searchNode
											? () => setMobileSearchOpen(true)
											: undefined
									}
									searchOpen={mobileSearchOpen}
									showAssistant={showAssistant}
									assistantLabel={assistantLabel}
									onAssistantClick={onAssistantClick}
									assistantActive={assistantActive}
									showProfile={showProfile}
									background={resolvedSidebarSurface}
									color={sidebarChromeFg}
									activeColor={resolvedSidebarAccent}
									activeBackground={sidebarChromeHover}
								/>
							)}

							{/* Main Content Area. The page is the host's: data-lw-host
							    keeps the shell's scoped resets off it. */}
							<main
								data-lw-host=''
								className={cn(
									'lw-content-padding lw:grow',
									contentClassName
								)}
								style={
									{
										...contentPaddingVars,
										// Where sticky page elements should pin (below the mobile bar)
										'--lumora-sticky-top': isMobile
											? `${MOBILE_BAR_HEIGHT_PX}px`
											: '0px',
										padding:
											'var(--lumora-content-padding)',
										width: desktopSidebarWidthPx
											? `calc(100% - ${desktopSidebarWidthPx}px)`
											: '100%',
										marginTop: isMobile
											? `${MOBILE_BAR_HEIGHT_PX}px`
											: 0,
										// Keep the last content clear of the bottom bar
										...(useBottomBar && {
											paddingBottom: `calc(var(--lumora-content-padding) + ${bottomBarSpace})`
										}),
										backgroundColor: resolvedContentBg,
										...contentStyles
									} as React.CSSProperties
								}
							>
								{children}
							</main>

							{GlobalChatSidebar && (
								<ChatPanel
									open={isChatOpen}
									variant={chatVariant}
									position={chatPanelPosition}
									width={chatPanelWidth}
									sidebarWidthPx={desktopSidebarWidthPx}
									// Sits above the floating Nexa button when there is one
									bottomOffsetPx={
										showAssistant &&
										assistantPlacement === 'floating'
											? FLOATING_ASSISTANT_CLEARANCE_PX
											: 0
									}
									fullScreen={isMobile}
									fullScreenBottom={
										useBottomBar ? bottomBarSpace : '0px'
									}
									onClose={onChatClose}
								>
									<GlobalChatSidebar />
								</ChatPanel>
							)}

							{showAssistant &&
								assistantPlacement === 'floating' &&
								!useBottomBar && (
									<AssistantButton
										variant='floating'
										// Moves left of the docked chat instead of hiding under it
										rightOffsetPx={dockedChatOffsetPx}
										shortcutKeys={shortcutKeys}
										onClick={onAssistantClick}
										active={assistantActive}
										busy={assistantBusy}
									/>
								)}

							{/* Updates drawer (container only; content from host). On
				    desktop it opens beside the sidebar and as tall as it, by
				    the bell; otherwise on the right. `key` remounts the content
				    when a different tab is requested, so hosts that read
				    `initialTab` once still switch. */}
							{showNotifications &&
								NotificationSidebarContent && (
									<Sheet
										open={updatesDrawer.open}
										modal={!bellHover.openedByHover}
										onOpenChange={open => {
											if (!open) closeUpdates();
										}}
									>
										<SheetContent
											{...bellHover.contentProps}
											// Over a hover-opened drawer the pointer is still in the rail
											onMouseOver={
												autoHideRail &&
												bellHover.openedByHover
													? edgeReveal.rootProps
															.onMouseOver
													: undefined
											}
											// A hover leaves focus where it was
											onOpenAutoFocus={event => {
												if (bellHover.openedByHover) {
													event.preventDefault();
												}
											}}
											side={
												drawerPlacement
													? 'left'
													: 'right'
											}
											srTitle='Updates'
											className={
												drawerPlacement
													? 'lw-slide-from-edge lw:overflow-hidden lw:rounded-lg lw:border-0'
													: 'lw:overflow-hidden lw:rounded-l-lg lw:border-0'
											}
											style={
												drawerPlacement
													? {
															width: 380,
															maxWidth: `calc(100vw - ${drawerPlacement.left}px)`,
															left: drawerPlacement.left,
															top: drawerPlacement.top,
															height: drawerPlacement.height
														}
													: {
															width: 380,
															maxWidth: '100vw'
														}
											}
										>
											{/* SheetContent is a scope root; the reset stops at a host *below* it. */}
											<div
												data-lw-host=''
												className='lw:flex lw:min-h-0 lw:flex-1 lw:flex-col'
											>
												<NotificationSidebarContent
													key={updatesDrawer.tab}
													onClose={closeUpdates}
													initialTab={
														updatesDrawer.tab
													}
												/>
											</div>
										</SheetContent>
									</Sheet>
								)}
						</div>
					</NotificationIconContext.Provider>
				</SidebarSurfaceContext.Provider>
			</GlassAccentContext.Provider>
		</ShellThemeContext.Provider>
	);
};

export default LumoraWrapper;
