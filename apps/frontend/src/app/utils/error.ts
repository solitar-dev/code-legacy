export enum ErrorCode {
	URL_NOT_FOUND = "URL_NOT_FOUND",
	URL_EXPIRED = "URL_EXPIRED",
	URL_DISABLED = "URL_DISABLED",
	ALIAS_ALREADY_EXISTS = "ALIAS_ALREADY_EXISTS",
	PASSWORD_PROTECTED = "PASSWORD_PROTECTED",
	INCORRECT_PASSWORD = "INCORRECT_PASSWORD",
	VALIDATION_ERROR = "VALIDATION_ERROR",
}

type ApiProblem = {
	code: ErrorCode;
	detail?: string;
	errors?: Record<string, { message: string }[]>;
};

export function getApiProblem(error: unknown) {
	return (error as { data?: ApiProblem } | null | undefined)?.data;
}

export function getValidationMessage(problem: ApiProblem) {
	return Object.values(problem.errors ?? {}).flat()[0]?.message ?? problem.detail;
}
