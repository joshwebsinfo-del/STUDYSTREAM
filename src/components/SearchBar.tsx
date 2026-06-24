import { useState } from 'react';
import React from 'react';                
import { Search } from 'lucide-react';
import { searchVideos } from '../services/youtube';
import { Video } from '../types';

interface SearchBarProps {
  onResults: (videos: Video[]) => void;
  setLoading: (loading: boolean) => void;
}

export default function SearchBar({ onResults, setLoading }: SearchBarProps) {
  const [query, setQuery] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    try {
      const data = await searchVideos(query);
      if (data.items) {
        const formattedVideos: Video[] = data.items.map((item: any) => ({
          id: item.id.videoId,
          title: item.snippet.title,
          channel: item.snippet.channelTitle,
          thumbnail: item.snippet.thumbnails.high.url,
          duration: '00:00',
          category: 'Search Result'
        }));
        onResults(formattedVideos);
      } else {
        onResults([]);
      }
    } catch (error) {
      console.error('Search failed', error);
      onResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSearch} className="relative mb-6">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
      <input
        type="text"
        placeholder="Search videos..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
      />
    </form>
  );
}
