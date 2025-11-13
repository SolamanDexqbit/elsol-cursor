export default function MapEmbed() {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden h-96">
      {/* TODO: Replace with actual Google Maps embed */}
      <div className="w-full h-full bg-gray-200 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-2">📍</div>
          <p className="text-gray-600">Map Embed Placeholder</p>
          <p className="text-sm text-gray-500 mt-2">London, United Kingdom</p>
        </div>
      </div>
      {/* 
      Example Google Maps embed:
      <iframe
        src="https://www.google.com/maps/embed?pb=..."
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      */}
    </div>
  );
}



