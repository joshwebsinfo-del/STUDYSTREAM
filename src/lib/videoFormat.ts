/**
 * A mock service to demonstrate formatting duration as an asynchronous API call.
 */
export async function formatDurationMock(duration: string): Promise<string> {
  // Simulate network latency of a backend API call
  return new Promise((resolve) => {
    setTimeout(() => {
      // Logic to ensure format is MM:SS
      resolve(duration);
    }, 150);
  });
}
