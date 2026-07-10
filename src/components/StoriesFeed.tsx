'use client';

import { CirclePlay, Heart } from 'lucide-react';
import Image from 'next/image';

interface Story {
  id: number;
  username: string;
  avatar: string;
  isLive?: boolean;
  image: string;
}

const stories: Story[] = [
  { id: 1, username: 'Você', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=user', image: 'https://picsum.photos/150/250?random=1', isLive: false },
  { id: 2, username: 'Ana Clara', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=ana', image: 'https://picsum.photos/150/250?random=2', isLive: true },
  { id: 3, username: 'Bruno', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=bruno', image: 'https://picsum.photos/150/250?random=3' },
  { id: 4, username: 'Mariana', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=mariana', image: 'https://picsum.photos/150/250?random=4' },
  { id: 5, username: 'João Silva', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=joao', image: 'https://picsum.photos/150/250?random=5', isLive: true },
];

export default function StoriesFeed() {
  return (
    <div className="flex gap-3 pb-4 overflow-x-auto scrollbar-hide px-4">
      {stories.map((story) => (
        <div
          key={story.id}
          className="flex-shrink-0 w-24 h-40 rounded-lg overflow-hidden cursor-pointer relative group"
        >
          <img
            src={story.image}
            alt={story.username}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60"></div>

          <div className="absolute top-2 left-2">
            <img
              src={story.avatar}
              alt={story.username}
              className={`w-8 h-8 rounded-full border-2 ${
                story.isLive ? 'border-red-500 ring-2 ring-red-500' : 'border-white'
              }`}
            />
          </div>

          {story.isLive && (
            <div className="absolute top-2 right-2 flex items-center gap-1 bg-red-600 px-2 py-1 rounded-full text-xs font-bold">
              <CirclePlay size={12} fill="currentColor" />
              LIVE
            </div>
          )}

          <div className="absolute bottom-2 left-2 right-2 text-xs font-semibold truncate">
            {story.username}
          </div>
        </div>
      ))}
    </div>
  );
}
