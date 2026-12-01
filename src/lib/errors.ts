import axios from "axios";

/**
 * Turns whatever was thrown into a short message that is safe to show to a
 * user. Raw Axios messages such as "Request failed with status code 500" are
 * technical, so we translate the common cases.
 */
export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (error.code === "ECONNABORTED") {
      return "The request took too long. Please try again.";
    }
    if (!error.response) {
      return "We couldn't reach the server. Check your internet connection and try again.";
    }
    if (error.response.status >= 500) {
      return "The server ran into a problem. Please try again in a moment.";
    }
    return `The request failed (status ${error.response.status}). Please try again.`;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}
