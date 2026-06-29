const { YoutubeTranscript } = require('youtube-transcript');

// Helper to extract YouTube video ID from various URL formats
function extractVideoId(url) {
  if (!url) return null;
  url = url.trim();
  if (url.length === 11) return url; // If it's already an 11-char ID

  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=|shorts\/)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

// Scrape transcript from YouTube video using library
async function getTranscript(videoId) {
  try {
    const rawSegments = await YoutubeTranscript.fetchTranscript(videoId);
    
    if (!rawSegments || rawSegments.length === 0) {
      throw new Error('No transcript segments found.');
    }

    // Map properties: YoutubeTranscript returns text, duration (ms), offset (ms)
    // We map it to: text, duration (seconds), start (seconds)
    const segments = rawSegments.map(seg => ({
      text: seg.text,
      start: seg.offset / 1000,
      duration: seg.duration / 1000
    }));

    return {
      success: true,
      language: rawSegments[0]?.lang || 'en',
      segments
    };
  } catch (error) {
    console.error(`Error in getTranscript (library) for video ${videoId}:`, error.message);
    return {
      success: false,
      error: `Failed to fetch captions: ${error.message}. Please verify that the YouTube video has subtitles (closed captions) enabled and is not region-restricted.`
    };
  }
}

module.exports = {
  extractVideoId,
  getTranscript
};
