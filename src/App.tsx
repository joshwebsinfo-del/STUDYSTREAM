/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import { Menu } from 'lucide-react';
import { Video } from './types';

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query: string) => {
    setLoading(true);
    const res = await fetch(`/api/youtube/search?q=${encodeURIComponent(query)}`);
    const data = await res.json();
    setVideos(data.items?.map((item: any) => ({
      id: item.id.videoId,
      title: item.snippet.title,
      channel: item.snippet.channelTitle,
      thumbnail: item.snippet.thumbnails.high.url,
      duration: 'N/A', 
      category: 'General'
    })) || []);
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} onSearch={handleSearch} />
      <div className="flex-1 flex flex-col">
        <header className="sticky top-0 bg-white/80 backdrop-blur-sm border-b border-gray-200 p-4 flex items-center md:hidden">
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-gray-600">
            <Menu className="w-6 h-6" />
          </button>
          <span className="ml-4 font-bold text-gray-900">LearnStream</span>
        </header>
        <main className="flex-1">
          <Dashboard 
            videos={videos} 
            loading={loading} 
            onSearch={handleSearch} 
            setVideos={setVideos}
            setLoading={setLoading}
          />
        </main>
      </div>
    </div>
  );
}
