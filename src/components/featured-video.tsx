"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";

export function FeaturedVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="featured-video">
      {playing ? (
        <iframe
          src="https://www.youtube-nocookie.com/embed/Qt3zbUNKd-0?autoplay=1&rel=0"
          title="Meet Lee Ming"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="featured-video-play"
          onClick={() => setPlaying(true)}
          aria-label="Play Meet Lee Ming"
        >
          <Image
            src="/images/video/meet-wei-chen.png"
            alt="Lee Ming at his desk beside the KnowledgeBase website"
            width={1672}
            height={941}
            unoptimized
            className="featured-video-poster"
          />
          <span className="featured-video-caption">
            <span className="featured-video-icon">
              <Play size={24} aria-hidden="true" fill="currentColor" />
            </span>
            <span>
              <strong>Watch my introduction</strong>
              <span className="featured-video-label">Meet the engineer behind the work</span>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
