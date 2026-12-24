<script setup lang="ts">
const route = useRoute();

const shortCode = typeof route.query.c === "string" ? route.query.c : "";

if (!shortCode) {
	await navigateTo("/");
}
</script>

<template>
	<UnlockForm v-if="shortCode" :short-code />
</template>
