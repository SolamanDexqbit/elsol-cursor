"use client";

import { useState } from "react";

interface GalleryImage {
  id: string;
  url: string;
  title: string;
  category: string;
}

interface GalleryProps {
  images: GalleryImage[];
}

export default function Gallery({ images }: GalleryProps) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((image) => (
          <div
            key={image.id}
            onClick={() => setSelectedImage(image)}
            className="bg-gray-200 h-64 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition"
          >
            {/* TODO: Replace with actual images */}
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <span className="text-gray-500 text-sm">{image.title}</span>
                <div className="text-xs text-gray-400 mt-1">{image.category}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white hover:text-primary"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="bg-white rounded-lg p-4">
              <div className="bg-gray-200 h-96 flex items-center justify-center mb-4">
                <span className="text-gray-500">{selectedImage.title}</span>
              </div>
              <h3 className="text-xl font-bold text-dark">{selectedImage.title}</h3>
              <p className="text-gray-600">{selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}



