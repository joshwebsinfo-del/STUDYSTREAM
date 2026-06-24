/**
 * YouTube API service.
 * Note: Actual API key usage happens on the server in server.ts to ensure security.
 * These client-side functions call our secure backend proxy endpoints.
 */

export async function searchVideos(query: string) {
  const response = await fetch(`/api/youtube/search?q=${encodeURIComponent(query)}`);
  if (!response.ok) {
    throw new Error('Failed to fetch videos');
  }
  return response.json();
}

// In a real application, this would fetch from a database or a mapping service.
export async function getCategories() {
  // For now, this is a mock implementation as categories are predefined.
  return Promise.resolve([
    'All', 'Programming', 'Web Development', 'Databases', 
    'Networking & Cybersecurity', 'Hardware & IT Administration', 
    'AI & Machine Learning', 'Academic Lectures'
  ]);
}
