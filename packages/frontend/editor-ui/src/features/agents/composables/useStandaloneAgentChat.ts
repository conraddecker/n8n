import { computed } from 'vue';
import { useRoute, type RouteRecordNameGeneric } from 'vue-router';

import { AGENT_N8N_CHAT_VIEW } from '../constants';
import { useAgentsN8nChatVariantC } from './useAgentsN8nChatVariantC';

/**
 * Whether the page runs as an app from the phone home screen, not in a browser tab.
 * iOS Safari sets `navigator.standalone`. Other browsers match the display-mode media query.
 */
export function isLaunchedAsHomeScreenApp(): boolean {
	if (typeof window === 'undefined') return false;
	if ((window.navigator as Navigator & { standalone?: boolean }).standalone === true) return true;
	return window.matchMedia?.('(display-mode: standalone)').matches ?? false;
}

/**
 * The agent chat page renders full screen, without the app shell, for n8n Chat variant C
 * and when the page is launched from the home screen.
 */
export function useStandaloneAgentChat() {
	const route = useRoute();
	const { isVariantC } = useAgentsN8nChatVariantC();

	/** For a route that is not the current one yet, e.g. in a navigation guard. */
	function isStandaloneAgentChatRoute(name: RouteRecordNameGeneric | undefined): boolean {
		return name === AGENT_N8N_CHAT_VIEW && (isVariantC.value || isLaunchedAsHomeScreenApp());
	}

	const isStandaloneAgentChat = computed(() => isStandaloneAgentChatRoute(route.name));
	return { isStandaloneAgentChat, isStandaloneAgentChatRoute };
}
