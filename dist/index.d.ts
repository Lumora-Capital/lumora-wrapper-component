import { default as default_2 } from 'react';
import * as React_2 from 'react';

/**
 * Authentication error codes
 */
export declare const AUTH_ERROR_CODES: {
    readonly STORAGE_ACCESS_DENIED: "STORAGE_ACCESS_DENIED";
    readonly TOKEN_NOT_FOUND: "TOKEN_NOT_FOUND";
    readonly TOKEN_INVALID: "TOKEN_INVALID";
    readonly TOKEN_EXPIRED: "TOKEN_EXPIRED";
    readonly LOGOUT_FAILED: "LOGOUT_FAILED";
    readonly UNKNOWN_ERROR: "UNKNOWN_ERROR";
};

/**
 * Authentication utility functions with comprehensive error handling
 * Handles token management, validation, and error recovery
 * Centralized location for all user/session checks
 */
/**
 * Custom error class for authentication-related errors
 */
export declare class AuthError extends Error {
    code: string;
    originalError: Error | null;
    timestamp: string;
    constructor(message: string, code: string, originalError?: Error | null);
}

/**
 * Authentication result interface
 */
export declare interface AuthResult {
    isAuthenticated: boolean;
    error: AuthError | null;
}

/**
 * Authentication tokens interface
 */
export declare interface AuthTokens {
    accessToken: string | null;
    refreshToken: string | null;
    user: UserData | null;
}

/** What the auto-hidden rail covers when it slides in: the capsule and its
 * gutters. It sits over dialogs, so apps keep their dialogs clear of it. */
export declare const AUTO_HIDE_RAIL_WIDTH_PX: number;

/** MUI's breakpoint names, which `contentPadding` objects are keyed by. */
declare type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Clear all authentication data from localStorage
 * Clears both standardized and legacy keys for complete cleanup
 * @returns Result of clear operation
 */
export declare const clearAuthTokens: () => StorageResult;

export declare const CollapsibleSidebar: React_2.FC<CollapsibleSidebarProps>;

export declare interface CollapsibleSidebarProps {
    mainLinks: SidebarLink[];
    /** Bottom group; rendered after a divider and pinned to the bottom. */
    secondaryLinks?: SidebarLink[];
    activePath?: string;
    onLinkClick?: (path: string) => void;
    /** Called after a row's `action` runs, e.g. to close the mobile menu. */
    onLinkAction?: () => void;
    /** Brand logo, rendered in the header bar while expanded. */
    logo?: React_2.ReactNode;
    /** App title wordmark (uppercased); shown in the header bar while expanded. */
    title?: string;
    /** Makes the header-bar brand (title + logo) a button. */
    onBrandClick?: (event: React_2.MouseEvent<HTMLElement>) => void;
    /** Whether the brand's platform menu is open; left out, it has none. */
    brandMenuOpen?: boolean;
    /** @deprecated Never rendered — the section header row was dropped. */
    sectionTitle?: string;
    /**
     * Render the 64px in-sidebar header bar (the brand). Used
     * by the full-height collapsible layout; off by default so the labeled rail
     * and existing consumers are unaffected. When on, `topInsetPx` is ignored —
     * the header itself occupies the top of the surface.
     */
    showHeaderBar?: boolean;
    /** Header bar background; defaults to the sidebar surface color. */
    headerBackgroundColor?: string;
    /**
     * Header bar foreground (wordmark + logo). Defaults to the idle
     * accent-on-surface tint (see `foregroundColor`) when the header shares the
     * sidebar surface, and to auto-contrast from `headerBackgroundColor` when
     * one is given. Auto-contrast only parses hex colors — set this explicitly
     * when the header background is a non-hex value.
     */
    headerForegroundColor?: string;
    /** Wordmark + logo tint in the header; defaults to `headerForegroundColor`. */
    brandColor?: string;
    /** Solid background of the highlighted item — shared by the active item and
     * any item on hover (default '#01584f'). */
    activeAccentColor?: string;
    /** Fill of the highlighted item alone, when it should differ from
     * `activeAccentColor` (which also tints the idle icons and text). */
    activeBackgroundColor?: string;
    /** The glass rail's group arrow; defaults to the icon colour, softened. */
    groupArrowColor?: string;
    /** Light tint for a parent's child group (default derived). */
    groupAccentColor?: string;
    /** Foreground of the highlighted item (active or hovered); default
     * auto-contrast from the accent. */
    activeForegroundColor?: string;
    /** Idle (inactive) text/icon color on the surface. Defaults to the accent in
     * light mode and the theme text color on a dark surface. Set this to tint
     * idle labels independently of the active highlight (e.g. a light teal on a
     * dark rail whose active item is a darker solid green). */
    foregroundColor?: string;
    /** Sidebar surface background (default '#ffffff'). */
    surfaceBackgroundColor?: string;
    /**
     * Flyout panel surface (`submenuMode="flyout"`); defaults to the sidebar
     * surface. Set it when the rail's own surface is see-through.
     */
    flyoutSurfaceColor?: string;
    /** Icon rail when true; the owner decides when (e.g. on hover). */
    collapsed?: boolean;
    /** Expanded width: px, or any CSS width (e.g. '100%' in a bottom sheet). */
    expandedWidth?: number | string;
    collapsedWidth?: number;
    /**
     * When collapsed, show `link.text` as a caption beneath each icon instead of
     * icon-only + tooltip. Used by the non-collapsible `rail-labeled` layout.
     */
    showLabels?: boolean;
    /**
     * Top padding (px) above the links when there is no header bar, e.g. to
     * clear a host app's own fixed top bar.
     */
    topInsetPx?: number;
    /**
     * Rendered between the brand and the links (e.g. an assistant launcher and
     * a global search). The owner decides what to show for the collapsed state.
     */
    topContent?: React_2.ReactNode;
    /** Pinned below the links, outside the scroll area (e.g. notifications + user). */
    footer?: React_2.ReactNode;
    /**
     * How the collapsed icon rail shows a group's pages. `'inline'` (default)
     * stacks their icons under the group's; `'flyout'` opens them on hover as a
     * row of glass tiles beside the rail, over a dim of the page, and the rail
     * labels become hover labels. Applies to the icon-only rail (`collapsed`
     * without `showLabels`).
     */
    submenuMode?: 'inline' | 'flyout';
}

export declare type ContentPadding = SpacingValue | Partial<Record<Breakpoint, SpacingValue>>;

/**
 * A band that spans the whole content area of LumoraWrapper, edge to edge,
 * whatever `contentPadding` is — e.g. a page header with a stepper and tabs.
 * It cancels the padding with negative margins read from the wrapper's
 * `--lumora-content-padding`, so the rest of the page keeps its spacing.
 */
export declare const FullBleedSection: React_2.FC<FullBleedSectionProps>;

export declare interface FullBleedSectionProps {
    children: React_2.ReactNode;
    /**
     * Also cancel the top padding, so the section starts flush under the top
     * of the content area. Use it for the first element of a page (default).
     */
    flushTop?: boolean;
    /** Stay pinned to the top while the page scrolls (e.g. a detail header with tabs). */
    sticky?: boolean;
    /** Section background (any CSS colour); defaults to the surface colour (--bg-surface). */
    background?: string;
    /** Hairline under the section. Default true. */
    divider?: boolean;
    /**
     * Keep the page padding inside the section so its content lines up with
     * the rest of the page. Default true; `false` lets content touch the edges.
     */
    inset?: boolean;
    className?: string;
    style?: React_2.CSSProperties;
    /**
     * @deprecated Use `className` / `style`. Only a plain object of CSS
     * properties is still honoured (merged into `style`); MUI shorthands,
     * theme callbacks and nested selectors are ignored.
     */
    sx?: Record<string, unknown>;
}

/**
 * Handle authentication errors with user-friendly messages
 * @param error - The error to handle
 * @returns User-friendly error message
 */
export declare const getAuthErrorMessage: (error: Error | AuthError) => string;

/**
 * Get authentication tokens from localStorage
 * Automatically migrates legacy keys if found
 * @returns Authentication data with standardized keys
 * @throws {AuthError} If storage access fails
 */
export declare const getAuthTokens: () => AuthTokens;

/**
 * Get user data from localStorage
 * @returns User data or error
 */
export declare const getCurrentUser: () => UserResult;

/**
 * Lumora's MUI design tokens for a light or dark theme, for hosts that still
 * build an MUI theme: `createTheme(getDesignTokens(mode))`.
 */
export declare const getDesignTokens: (mode: PaletteMode) => LumoraDesignTokens;

/**
 * Check if user is authenticated
 * @returns Authentication status
 */
export declare const isAuthenticated: () => AuthResult;

/** Keyboard shortcut hint, e.g. ⌘ J. */
export declare const Kbd: React_2.FC<{
    keys: string[];
}>;

/**
 * Log authentication errors for debugging
 * @param error - The error to log
 * @param context - Context where the error occurred
 */
export declare const logAuthError: (error: Error | AuthError, context?: string) => void;

/** The shape `getDesignTokens` returns: an MUI `ThemeOptions` subset. */
declare type LumoraDesignTokens = {
    palette: Record<string, unknown> & {
        mode: PaletteMode;
    };
    typography: Record<string, unknown>;
    shape: {
        borderRadius: number;
    };
    shadows: string[];
};

/** One entry of the platform switcher opened from the sidebar logo. */
export declare type LumoraPlatform = {
    /** Stable id; `currentPlatformKey` matches against it. */
    key: string;
    name: string;
    /** One line under the name, e.g. what the platform is for. */
    description?: string;
    /** The platform's colour, shown as its dot (and its tick when current). */
    accentColor?: string;
    /**
     * Home page, opened in this tab when the platform is chosen and the host
     * passes no `onPlatformSelect`.
     */
    url?: string;
    /** Listed but cannot be chosen, e.g. a platform that is still to come. */
    disabled?: boolean;
};

/**
 * The app shell in outline, sized like LumoraWrapper's sidebar and top bar so
 * the layout does not jump when the app loads. The wrapper shows it while it
 * checks the session; hosts can show it on their own pre-app screens (an OAuth
 * callback, a redirect) by passing the props they give the wrapper.
 */
export declare const LumoraShellSkeleton: default_2.FC<LumoraShellSkeletonProps>;

/** The LumoraWrapper layout props the skeleton needs; pass the same values. */
export declare interface LumoraShellSkeletonProps {
    theme?: ThemeMode;
    /**
     * CSS selector that matches an ancestor while the page is dark, e.g.
     * `html[data-color-scheme="dark"]` set by a script before the first paint.
     * With it the skeleton draws both modes and CSS shows the right one, so
     * server-rendered HTML opens in the user's mode; `theme` is then ignored.
     */
    darkModeSelector?: string;
    sidebarVariant?: SidebarVariant;
    sidebarSubmenu?: SidebarSubmenu;
    /** As LumoraWrapper's: an auto-hidden rail draws no placeholder. */
    sidebarAutoHide?: boolean;
    /** As LumoraWrapper's: the outline is drawn at the open sidebar's width. */
    sidebarAlwaysExpanded?: boolean;
    showSidebar?: boolean;
    contentPadding?: ContentPadding;
    sidebarBackgroundColor?: ShellColor;
    contentBackgroundColor?: ShellColor;
    /**
     * The page's own loading outline, drawn in the content area instead of
     * the generic one, so the page that loads next keeps the same picture
     * rather than swapping one skeleton for another. It is drawn once per
     * mode when `darkModeSelector` is set, so it should style itself with CSS
     * that follows that selector (or not depend on the mode at all).
     */
    content?: default_2.ReactNode;
}

/**
 * LumoraWrapper component provides a consistent layout structure for authenticated pages
 * and handles proactive token refresh to prevent session expiry during active use.
 */
declare const LumoraWrapper: default_2.FC<LumoraWrapperProps>;
export { LumoraWrapper }
export default LumoraWrapper;

export declare interface LumoraWrapperProps {
    children: default_2.ReactNode;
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
    logo?: default_2.ReactNode;
    /**
     * Called when the brand block (app name + logo) is clicked. When omitted
     * the brand is static. Typical use: navigate to the app's landing page.
     */
    onBrandClick?: (event: default_2.MouseEvent<HTMLElement>) => void;
    /**
     * The app's global search, rendered in the sidebar under the brand and
     * above the links. When the sidebar is collapsed it becomes a search icon
     * that expands the sidebar and focuses the first input inside it; on the
     * fixed narrow rails the icon opens it in a popover.
     */
    searchComponent?: default_2.ReactNode;
    /** The rail's search icon, in place of the default magnifier. */
    searchIcon?: default_2.ReactNode;
    /** The notifications bell's icon, in place of the default. */
    notificationsIcon?: default_2.ReactNode;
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
    sessionSkeletonContent?: default_2.ReactNode;
    activePath?: string;
    onLinkClick?: (path: string) => void;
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
    onSettingsItemClick?: (item: SettingsItem, section: SettingsSection) => void;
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
    NotificationSidebarContent?: default_2.ComponentType<NotificationSidebarContentProps>;
    /** Unread What's New count: the other half of the bell badge. */
    whatsNewCount?: number;
    /** Bell fallback, used when there is no `NotificationSidebarContent`. */
    onNotificationsClick?: () => void;
    /** @deprecated The `panel` account menu no longer has this entry; ignored. */
    onWhatsNewClick?: () => void;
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
    onVerify?: (userData: {
        name: string;
        email: string;
        profilePicture: string;
        role: string;
    }) => void;
    alertProps?: {
        title?: string;
        message?: string;
        buttonText?: string;
        onButtonClick?: () => void;
        show?: boolean;
    };
    /**
     * Inline styles for the shell root, the desktop sidebar and the `<main>`
     * content area. They were MUI `sx` objects; now plain CSS properties
     * (a flat `sx` object of CSS properties still works as is). Use the
     * `*ClassName` props for anything else.
     */
    style?: default_2.CSSProperties;
    sidebarStyles?: default_2.CSSProperties;
    contentStyles?: default_2.CSSProperties;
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
    /** The chat UI, shown while `useChatSidebar().isOpen` is true. */
    GlobalChatSidebar?: default_2.ComponentType;
    /** Hook (called every render) reporting whether the chat is open. */
    useChatSidebar?: () => {
        isOpen: boolean;
    };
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
    customNavbar?: default_2.ComponentType<any>;
    /** @deprecated See `customNavbar`. */
    customNavbarProps?: Record<string, any>;
    /** @deprecated Accepted but ignored; there is no header on desktop. */
    showHeader?: boolean;
    /** @deprecated Accepted but ignored; there is no header on desktop. */
    headerStyles?: default_2.CSSProperties;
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

/** Props the wrapper passes to the host's updates-drawer content component. */
export declare interface NotificationSidebarContentProps {
    onClose: () => void;
    /**
     * Tab to show when the drawer opens: `'notifications'` from the bell and
     * the Notifications entry, `'whats-new'` from the `panel` account menu's
     * What's New entry. Hosts with a single-purpose drawer can ignore it.
     */
    initialTab?: UpdatesTab;
}

/**
 * Lumora's former MUI design tokens, kept as plain data (no MUI import) so a
 * host that still builds an MUI theme can match the old shell:
 * `createTheme(getDesignTokens(mode))`. The shell itself no longer reads
 * them — it is styled by its stylesheet (styles.css) from Nexa's tokens.
 */
declare type PaletteMode = 'light' | 'dark';

/** @deprecated Row of the removed `panel` Settings card; kept for type imports. */
export declare type SettingsItem = {
    /** Stable id (defaults to a slug of `text`). */
    key?: string;
    text: string;
    /** Routed through `onLinkClick` when no `onClick`/`onSettingsItemClick`. */
    path?: string;
    onClick?: () => void;
    disabled?: boolean;
};

/** @deprecated Group of the removed `panel` Settings card; kept for type imports. */
export declare type SettingsSection = {
    title: string;
    items: SettingsItem[];
    defaultOpen?: boolean;
};

/** One colour for both modes, or one per mode (for a skeleton drawn in both, see darkModeSelector) */
export declare type ShellColor = string | {
    light: string;
    dark: string;
};

/** A top-level sidebar link. `path` is optional when it only groups `subitems`. */
export declare type SidebarLink = {
    text: string;
    path?: string;
    icon: default_2.ReactNode;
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

/** A quick action shown at the end of a sidebar row, e.g. "New request". */
export declare type SidebarLinkAction = {
    /** Accessible name and tooltip. */
    label: string;
    icon: default_2.ReactNode;
    onClick: () => void;
};

/**
 * A child of a sidebar parent. It is a page (`path`), or — with `subitems`
 * of its own — a section grouping pages, which gives an area a third level
 * (`CRM › Marketing › Campaigns`). A section without a path only expands and
 * collapses. Every variant renders the nesting recursively, but the visual
 * design assumes three levels: deeper trees indent further and nothing more.
 */
export declare type SidebarSubLink = {
    text: string;
    path?: string;
    icon?: default_2.ReactNode;
    subitems?: SidebarSubLink[];
};

declare type SidebarSubmenu = 'expand' | 'flyout';

declare type SidebarVariant = 'rail' | 'collapsible' | 'rail-labeled' | 'panel';

declare type SpacingValue = number | string;

/**
 * Storage result interface
 */
export declare interface StorageResult {
    success: boolean;
    error: AuthError | null;
}

/**
 * Store authentication tokens in localStorage
 * @param accessToken - The access token
 * @param refreshToken - The refresh token
 * @param user - User data object
 * @returns Result of storage operation
 */
export declare const storeAuthTokens: (accessToken: string | null, refreshToken: string | null, user?: UserData | null) => StorageResult;

declare type ThemeMode = 'dark' | 'light';

/** Tabs of the right-side updates drawer. */
export declare type UpdatesTab = 'notifications' | 'whats-new';

/**
 * User data interface
 */
export declare interface UserData {
    name?: string;
    email?: string;
    profilePicture?: string;
    role?: string;
    [key: string]: any;
}

/**
 * An extra entry in the user menu (and the `panel` account menu), e.g.
 * "What's New". Give it an `onClick`, or a `path` to navigate through the
 * wrapper's `onLinkClick`; `onClick` wins when both are set.
 */
export declare type UserMenuItem = {
    key: string;
    label: string;
    icon?: React_2.ReactNode;
    /** Count shown as a red pill; hidden when 0 or unset. */
    badge?: number;
    onClick?: () => void;
    path?: string;
};

/**
 * User result interface
 */
export declare interface UserResult {
    user: UserData | null;
    error: AuthError | null;
}

export { }
