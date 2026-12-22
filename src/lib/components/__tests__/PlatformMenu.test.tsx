import { HouseIcon as Home } from 'lucide-react';
import { useIsMobile } from '../useMediaQuery';
import LumoraWrapper, {
	type LumoraPlatform,
	type LumoraWrapperProps
} from '../LumoraWrapper';
import {
	act,
	fireEvent,
	lumoraTestRequiredProps,
	render,
	screen,
	within
} from './testUtils';

jest.mock('../useMediaQuery', () => ({
	...jest.requireActual('../useMediaQuery'),
	useIsMobile: jest.fn(() => false)
}));
const mockUseMediaQuery = useIsMobile as jest.MockedFunction<
	typeof useIsMobile
>;

const platforms: LumoraPlatform[] = [
	{
		key: 'centra',
		name: 'Centra',
		description: 'Deals, CRM and lending',
		accentColor: '#09C1AE'
	},
	{
		key: 'xpdite',
		name: 'XPdite',
		description: 'Knowledge graph and agent training',
		accentColor: '#2F6FD6'
	}
];

const renderWrapper = (props: Partial<LumoraWrapperProps> = {}) =>
	render(
		<LumoraWrapper
			{...lumoraTestRequiredProps}
			sidebarVariant='panel'
			sidebarLinks={[{ text: 'Deals', path: '/deals', icon: <Home /> }]}
			platforms={platforms}
			currentPlatformKey='centra'
			{...props}
		>
			<div>Page</div>
		</LumoraWrapper>
	);

const brand = () => screen.getByTestId('sidebar-header-brand');

describe('platform switcher', () => {
	beforeEach(() => {
		mockUseMediaQuery.mockReturnValue(false);
	});

	it('lists a disabled platform without letting it be chosen', () => {
		const onPlatformSelect = jest.fn();
		renderWrapper({
			onPlatformSelect,
			platforms: [platforms[0], { ...platforms[1], disabled: true }]
		});
		fireEvent.click(brand());
		const item = screen.getByTestId('platform-item-xpdite');
		expect(item).toHaveAttribute('aria-disabled', 'true');
		fireEvent.click(item);
		expect(onPlatformSelect).not.toHaveBeenCalled();
		expect(screen.getByTestId('platform-menu')).toBeInTheDocument();
	});

	it('makes the logo a dropdown toggle marked by a notch', () => {
		renderWrapper();
		expect(brand()).toHaveAttribute('aria-haspopup', 'menu');
		expect(brand()).toHaveAttribute('aria-expanded', 'false');
		expect(
			within(brand()).getByTestId('platform-switcher-logo')
		).toBeInTheDocument();
	});

	it('lists the platforms with the current one ticked', () => {
		renderWrapper();
		fireEvent.click(brand());
		expect(brand()).toHaveAttribute('aria-expanded', 'true');
		const menu = screen.getByTestId('platform-menu');
		expect(within(menu).getByText('XPdite')).toBeInTheDocument();
		expect(
			within(menu).getByText('Knowledge graph and agent training')
		).toBeInTheDocument();
		expect(
			within(screen.getByTestId('platform-item-centra')).getByTestId(
				'platform-current'
			)
		).toBeInTheDocument();
		expect(
			within(screen.getByTestId('platform-item-xpdite')).queryByTestId(
				'platform-current'
			)
		).toBeNull();
	});

	it('hands the chosen platform to onPlatformSelect and closes', () => {
		const onPlatformSelect = jest.fn();
		const onBrandClick = jest.fn();
		renderWrapper({ onPlatformSelect, onBrandClick });
		fireEvent.click(brand());
		fireEvent.click(screen.getByTestId('platform-item-xpdite'));
		expect(onPlatformSelect).toHaveBeenCalledWith(platforms[1]);
		// The logo opens the menu instead of leading home
		expect(onBrandClick).not.toHaveBeenCalled();
		expect(brand()).toHaveAttribute('aria-expanded', 'false');
	});

	it('is a glass card on the flyout (glass) rail', () => {
		renderWrapper({ sidebarSubmenu: 'flyout' });
		fireEvent.click(brand());
		expect(screen.getByTestId('platform-menu')).toHaveAttribute(
			'data-glass',
			'true'
		);
	});

	it('is a plain card without the glass rail', () => {
		renderWrapper();
		fireEvent.click(brand());
		expect(screen.getByTestId('platform-menu')).not.toHaveAttribute(
			'data-glass'
		);
	});

	it('closes when the auto-hiding rail hides', () => {
		jest.useFakeTimers();
		try {
			renderWrapper({ sidebarSubmenu: 'flyout', sidebarAutoHide: true });
			fireEvent.mouseOver(screen.getByTestId('sidebar-edge-reveal'));
			act(() => jest.advanceTimersByTime(100));
			fireEvent.click(brand());
			expect(screen.getByTestId('platform-menu')).toBeInTheDocument();

			// The pointer leaves for the page
			fireEvent.mouseOver(screen.getByText('Page'));
			act(() => jest.advanceTimersByTime(400));
			expect(screen.queryByTestId('platform-menu')).toBeNull();
			expect(brand()).toHaveAttribute('aria-expanded', 'false');
		} finally {
			jest.useRealTimers();
		}
	});

	it('keeps the brand a home link with a single platform', () => {
		const onBrandClick = jest.fn();
		renderWrapper({ platforms: platforms.slice(0, 1), onBrandClick });
		expect(brand()).not.toHaveAttribute('aria-haspopup');
		fireEvent.click(brand());
		expect(onBrandClick).toHaveBeenCalled();
		expect(screen.queryByTestId('platform-menu')).toBeNull();
	});
});
