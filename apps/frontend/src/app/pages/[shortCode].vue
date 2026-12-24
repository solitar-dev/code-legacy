<script setup lang="ts">
import { parseURL } from "ufo";

const route = useRoute();
const { $api } = useNuxtApp();
const urlRepository = repository($api);

const shortCode = route.params.shortCode!.toString();

const { data: originalUrl, error } = await useAsyncData(`forward:${shortCode}`, () =>
	urlRepository.getLongUrl(shortCode),
);

if (error.value) {
	const problem = getApiProblem(error.value);

	switch (problem?.code) {
		case ErrorCode.URL_NOT_FOUND:
			throw createError({
				status: error.value.status,
				statusText: $t("error.url_not_found"),
			});
		case ErrorCode.URL_EXPIRED:
			throw createError({
				status: error.value.status,
				statusText: $t("error.url_expired"),
			});
		case ErrorCode.URL_DISABLED:
			throw createError({
				status: error.value.status,
				statusText: $t("error.url_disabled"),
			});
		case ErrorCode.PASSWORD_PROTECTED:
			await navigateTo({
				path: "/unlock",
				query: {
					c: shortCode,
				},
			});
			break;
		default:
			throw createError({ status: 500, statusText: $t("error.default") });
	}
}

const isSecure = originalUrl.value && parseURL(originalUrl.value).protocol === "https:";

if (originalUrl.value && isSecure) {
	await navigateTo(originalUrl.value, {
		external: true,
		redirectCode: 301,
	});
}
</script>

<template>
	<NotSecureWarning :url="originalUrl" v-if="originalUrl && !isSecure" />
</template>
