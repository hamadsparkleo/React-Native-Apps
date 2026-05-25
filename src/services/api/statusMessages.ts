const DEFAULT = "Something went wrong. Please try again.";

const BY_STATUS: Record<number, string> = {
  400: 'The request could not be understood. Please check your input and try again.',
  401: 'You need to sign in again to continue.',
  403: "You don't have permission to do that.",
  404: "We couldn't find what you're looking for.",
  408: 'The request took too long. Please try again.',
  409: 'This action conflicts with the current state. Please refresh and try again.',
  422: "We couldn't process that information. Please check the form and try again.",
  429: "You're doing that too often. Please wait for 30 seconds and try again.",
  500: 'Our servers had a problem. Please try again in a few minutes.',
  502: 'Our service is temporarily unavailable. Please try again shortly.',
  503: 'Our service is temporarily unavailable. Please try again shortly.',
  504: 'The server took too long to respond. Please try again.',
};

/**
 * Maps HTTP status codes to short, user-facing copy.
 * Unknown codes still get a sensible generic line.
 */
export function getFriendlyMessageForStatus(status: number | null | undefined): string {
  if (status == null || Number.isNaN(status)) {
    return DEFAULT;
  }
  return BY_STATUS[status] ?? DEFAULT;
}

export function getNetworkFallbackMessage(): string {
  return "We couldn't reach the server. Check your connection and try again.";
}
