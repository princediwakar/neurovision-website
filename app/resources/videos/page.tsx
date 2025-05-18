import Link from 'next/link';

export default function VideosPage() {
  // Placeholder YouTube video IDs (replace with actual video IDs)
  const videos = [
    { id: 'dQw4w9WgXcQ', title: 'Understanding Brain Health', description: 'Dr. Yuvraj Lahre explains key aspects of brain health and neurology.' },
    { id: '3JZ_D3ELwOQ', title: 'Managing Spine Disorders', description: 'Learn about spine care and treatment options from Dr. Lahre.' },
    { id: 'kJQP7kiw5Fk', title: 'Nerve Pain Solutions', description: 'Dr. Lahre discusses nerve pain causes and treatments.' },
  ];

  return (
    <div className="bg-background text-foreground min-h-screen">
      {/* Header Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
          Neurology Videos by Dr. Yuvraj Lahre
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
          Explore insightful videos on brain, spine, and nerve health from Dr. Yuvraj Lahre, Neurovision Clinic’s expert neurologist, trained at AIIMS.
        </p>
      </section>

      {/* Video Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video) => (
              <div
                key={video.id}
                className="bg-card rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105"
              >
                {/* YouTube Embed */}
                <div className="relative w-full" style={{ paddingBottom: '56.25%' /* 16:9 aspect ratio */ }}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
                {/* Video Info */}
                <div className="p-4">
                  <h3 className="text-xl font-semibold mb-2">{video.title}</h3>
                  <p className="text-muted-foreground">{video.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 text-center bg-muted">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Consult Dr. Yuvraj Lahre
        </h2>
        <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
          Have questions about brain, spine, or nerve health? Book an appointment with Dr. Lahre via WhatsApp.
        </p>
        <Link
          href="https://wa.me/[ClinicNumber]?text=Hello,%20I%20would%20like%20to%20book%20an%20appointment%20with%20Dr.%20Yuvraj%20Lahre."
          className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-lg text-lg font-semibold transition-transform duration-300 hover:scale-105"
        >
          Book Now via WhatsApp
        </Link>
      </section>
    </div>
  );
}