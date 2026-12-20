import { reactive, ref } from 'vue';

import { AGENT_N8N_CHAT_VIEW } from '@/features/agents/constants';
import {
	isLaunchedAsHomeScreenApp,
	useStandaloneAgentChat,
} from '@/features/agents/composables/useStandaloneAgentChat';

const route = reactive<{ name: string | undefined }>({ name: AGENT_N8N_CHAT_VIEW });
const isVariantC = ref(false);

vi.mock('vue-router', () => ({
	useRoute: () => route,
}));

vi.mock('@/features/agents/composables/useAgentsN8nChatVariantC', () => ({
	useAgentsN8nChatVariantC: () => ({ isVariantC }),
}));

function setDisplayModeStandalone(matches: boolean) {
	vi.stubGlobal(
		'matchMedia',
		vi.fn((query: string) => ({ matches: matches && query === '(display-mode: standalone)' })),
	);
}

function setIosStandalone(value: boolean | undefined) {
	Object.defineProperty(window.navigator, 'standalone', { value, configurable: true });
}

describe('useStandaloneAgentChat', () => {
	beforeEach(() => {
		route.name = AGENT_N8N_CHAT_VIEW;
		isVariantC.value = false;
		setDisplayModeStandalone(false);
		setIosStandalone(undefined);
	});

	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it('keeps the app shell in a browser tab outside variant C', () => {
		const { isStandaloneAgentChat } = useStandaloneAgentChat();

		expect(isStandaloneAgentChat.value).toBe(false);
	});

	it('is standalone in variant C', () => {
		isVariantC.value = true;
		const { isStandaloneAgentChat } = useStandaloneAgentChat();

		expect(isStandaloneAgentChat.value).toBe(true);
	});

	it('is standalone when launched from the iOS home screen', () => {
		setIosStandalone(true);
		const { isStandaloneAgentChat } = useStandaloneAgentChat();

		expect(isStandaloneAgentChat.value).toBe(true);
	});

	it('is standalone when the browser reports the standalone display mode', () => {
		setDisplayModeStandalone(true);
		const { isStandaloneAgentChat } = useStandaloneAgentChat();

		expect(isStandaloneAgentChat.value).toBe(true);
	});

	it('keeps other routes in the app shell when launched from the home screen', () => {
		setIosStandalone(true);
		route.name = 'SomeOtherView';
		const { isStandaloneAgentChat, isStandaloneAgentChatRoute } = useStandaloneAgentChat();

		expect(isStandaloneAgentChat.value).toBe(false);
		expect(isStandaloneAgentChatRoute(AGENT_N8N_CHAT_VIEW)).toBe(true);
	});
});

describe('isLaunchedAsHomeScreenApp', () => {
	afterEach(() => {
		vi.unstubAllGlobals();
		setIosStandalone(undefined);
	});

	it('is false when matchMedia does not exist', () => {
		vi.stubGlobal('matchMedia', undefined);

		expect(isLaunchedAsHomeScreenApp()).toBe(false);
	});
});
