<script lang="ts" setup>
import { onBeforeUnmount, onMounted } from 'vue';
import BaseLayout from './BaseLayout.vue';
import { usePushConnectionStore } from '@/app/stores/pushConnection.store';

/**
 * Full-screen layout of the standalone agent chat page (variant C, or launched from the home
 * screen): no app shell, still behind login.
 */
const pushConnectionStore = usePushConnectionStore();

// The chat streams over the push connection (background jobs), as in the Assistant layout.
onMounted(() => {
	pushConnectionStore.pushConnect();
});

onBeforeUnmount(() => {
	pushConnectionStore.pushDisconnect();
});
</script>

<template>
	<BaseLayout data-test-id="agent-chat-layout" :class="$style.safeArea">
		<RouterView />
	</BaseLayout>
</template>

<style lang="scss" module>
// Keeps the chat clear of the notch and the home indicator when the page runs from the
// phone home screen (`viewport-fit=cover`). Each inset is 0 on a desktop browser.
.safeArea {
	box-sizing: border-box;
	padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom)
		env(safe-area-inset-left);
}
</style>
