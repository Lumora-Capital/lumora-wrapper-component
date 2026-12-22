import { getCurrentUser, isAuthenticated } from '../../authUtils';
import { createAxiosClient } from '../../axiosClient';
import { validateAndRefreshTokens } from '../../tokenValidator';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import LumoraWrapper, { type LumoraWrapperProps } from '../LumoraWrapper';
import {
	fireEvent,
	lumoraTestRequiredProps,
	render,
	screen,
	waitFor
} from './testUtils';

// authUtils' session checks are mocked in setupTests.ts (authenticated by default)
jest.mock('../../tokenValidator', () => ({
	validateAndRefreshTokens: jest.fn().mockResolvedValue(true)
}));
jest.mock('../../axiosClient', () => ({
	createAxiosClient: jest.fn(() => ({}))
}));

const renderWrapper = (props: Partial<LumoraWrapperProps> = {}) =>
	render(
		<LumoraWrapper {...lumoraTestRequiredProps} {...props}>
			<div data-testid='test-content'>Test Content</div>
		</LumoraWrapper>
	);

describe('LumoraWrapper - session', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	describe('session gate', () => {
		it('renders children when a session exists', () => {
			renderWrapper();
			expect(screen.getByTestId('test-content')).toBeInTheDocument();
			expect(
				lumoraTestRequiredProps.redirectToLogin
			).not.toHaveBeenCalled();
		});

		it('checks the session before the first paint, so a client mount never draws the skeleton', () => {
			// Outside act, which would flush passive effects too: only what the first commit and its
			// layout effects leave in the DOM, i.e. what the browser would paint first
			const container = document.createElement('div');
			document.body.appendChild(container);
			const root = createRoot(container);
			const previousActEnvironment = (
				globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
			).IS_REACT_ACT_ENVIRONMENT;
			(
				globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
			).IS_REACT_ACT_ENVIRONMENT = false;
			try {
				flushSync(() =>
					root.render(
						<LumoraWrapper {...lumoraTestRequiredProps}>
							<div data-testid='first-paint-content' />
						</LumoraWrapper>
					)
				);
				expect(
					container.querySelector(
						'[data-testid="first-paint-content"]'
					)
				).not.toBeNull();
			} finally {
				flushSync(() => root.unmount());
				container.remove();
				(
					globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
				).IS_REACT_ACT_ENVIRONMENT = previousActEnvironment;
			}
		});

		it('redirects to login and renders nothing without a session', () => {
			(isAuthenticated as jest.Mock).mockReturnValueOnce({
				isAuthenticated: false,
				error: null
			});
			const { container } = renderWrapper();

			expect(lumoraTestRequiredProps.redirectToLogin).toHaveBeenCalled();
			expect(container).toBeEmptyDOMElement();
		});

		it('leaves the session to the host with sessionManagedByHost', () => {
			(isAuthenticated as jest.Mock).mockReturnValue({
				isAuthenticated: false,
				error: null
			});
			localStorage.setItem('lumoraAccessToken', 'another-app');
			try {
				render(
					<LumoraWrapper
						sessionManagedByHost
						enableRefreshToken
						onLogout={jest.fn()}
					>
						<div data-testid='test-content' />
					</LumoraWrapper>
				);
				expect(screen.getByTestId('test-content')).toBeInTheDocument();
				expect(isAuthenticated).not.toHaveBeenCalled();
				expect(createAxiosClient).not.toHaveBeenCalled();
				expect(validateAndRefreshTokens).not.toHaveBeenCalled();
				expect(localStorage.getItem('lumoraAccessToken')).toBe(
					'another-app'
				);
			} finally {
				localStorage.clear();
				(isAuthenticated as jest.Mock).mockReturnValue({
					isAuthenticated: true,
					error: null
				});
			}
		});

		it('passes the stored user to onVerify once', () => {
			const onVerify = jest.fn();
			(getCurrentUser as jest.Mock).mockReturnValueOnce({
				user: { name: 'Riley', email: 'riley@example.com' },
				error: null
			});
			renderWrapper({ onVerify });

			expect(onVerify).toHaveBeenCalledTimes(1);
			expect(onVerify).toHaveBeenCalledWith({
				name: 'Riley',
				email: 'riley@example.com',
				profilePicture: '',
				role: ''
			});
		});
	});

	describe('token refresh', () => {
		it('creates the API client from apiBaseUrl', () => {
			renderWrapper({ apiBaseUrl: 'https://api.example.com' });
			expect(createAxiosClient).toHaveBeenCalledWith(
				'https://api.example.com'
			);
		});

		it('does not validate tokens when enableRefreshToken is false', () => {
			renderWrapper({ enableRefreshToken: false });
			expect(validateAndRefreshTokens).not.toHaveBeenCalled();
		});

		it('validates tokens on mount when enableRefreshToken is true', async () => {
			renderWrapper({ enableRefreshToken: true });
			await waitFor(() =>
				expect(validateAndRefreshTokens).toHaveBeenCalledWith(
					expect.anything(),
					lumoraTestRequiredProps.redirectToLogin
				)
			);
		});
	});

	describe('logout', () => {
		it('calls onLogout from the user menu', async () => {
			const onLogout = jest.fn();
			renderWrapper({ onLogout, userName: 'Riley Carter' });

			fireEvent.click(
				screen.getByRole('button', { name: /account menu for riley/i })
			);
			fireEvent.click(
				await screen.findByRole('menuitem', { name: /log out/i })
			);
			expect(onLogout).toHaveBeenCalled();
		});
	});
});
