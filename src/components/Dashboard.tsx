import { useState } from 'react';
import { Video } from '../types';
import VideoCard from './VideoCard';
import SearchBar from './SearchBar';
import VideoPlayer from './VideoPlayer';
import CategoryFilter from './CategoryFilter';

interface DashboardProps {
  videos: Video[];
  loading: boolean;
  onSearch: (query: string) => void;
  setVideos: (videos: Video[]) => void;
  setLoading: (loading: boolean) => void;
}

export default function Dashboard({ videos, loading, onSearch, setVideos, setLoading }: DashboardProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);

  const filteredVideos = videos.filter(video => {
    const matchesCategory = selectedCategory === 'All' || video.category === selectedCategory;
    return matchesCategory;
  });

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-gray-900 tracking-tight mb-8">Dashboard</h2>
      
      <SearchBar onResults={(newVideos) => { setVideos(newVideos); setSelectedVideoId(null); }} setLoading={setLoading}/>
      
      {selectedVideoId && (
        <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Now Watching</h3>
            <VideoPlayer videoId={selectedVideoId} />
        </div>
      )}

      <CategoryFilter 
        selectedCategory={selectedCategory} 
        onSelectCategory={(category) => { setSelectedCategory(category); setSelectedVideoId(null); if (category !== 'All') onSearch(category); }} 
      />

      {loading ? (
        <div className="text-center py-10 text-gray-500">Loading videos...</div>
      ) : videos.length === 0 ? (
        <div className="text-center py-10 text-gray-500">Search for videos to start learning.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="col-span-1 md:col-span-2">
          <h3 className="text-xl font-semibold mb-4 text-gray-800">Results</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVideos.map(video => <VideoCard key={video.id} video={video} onClick={() => setSelectedVideoId(video.id)} />)}
          </div>
        </section>
      </div>
      )}
    </div>
  );
}
