import { Video } from '../types';
import { Clock } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { formatDurationMock } from '../lib/videoFormat';

const VideoCard: React.FC<{ video: Video, onClick?: () => void }> = ({ video, onClick }) => {
  const [formattedDuration, setFormattedDuration] = useState<string>(video.duration);

  useEffect(() => {
    formatDurationMock(video.duration).then(setFormattedDuration);
  }, [video.duration]);

  return (
    <div 
      className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 ease-in-out hover:-translate-y-1 cursor-pointer"
      onClick={onClick}
    >
      <div className="aspect-video bg-gray-200 relative overflow-hidden">
        <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out" />
        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs font-medium px-2 py-1 rounded flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {formattedDuration}
        </div>
      </div>
      <div className="p-4">
        <h4 className="font-semibold text-gray-900 leading-tight mb-1 line-clamp-2">{video.title}</h4>
        <p className="text-sm text-gray-500">{video.channel}</p>
      </div>
    </div>
  );
};

export default VideoCard;
