import CTA from '@/components/sections/cta';
import MaxWidthWrapper from '@/components/shared/max-width-wrapper';
import { PageHeader } from '@/components/shared/page-header'; // Import the HeaderSection

export default function VideosPage() {
  // Neurology videos by Dr. Yuvraj Lahre
  const neurologyVideos = [
    { id: 'PHQze2rOGZw', title: 'Brain Stroke', description: 'Brain Stroke is a fatal and common neurological problem. This video is helpful to understand mechanism, risk factors, symptoms and treatment of brain stroke.' },
    { id: 'IGuz5F72I_w', title: 'Spinal Tuberculosis', description: 'Learn about spinal TB and treatment options from Dr. Lahre.' },
    { id: '5gXXiVRGIFQ', title: 'Nerve Pain Solutions', description: 'Know about the basic anatomy related to brain infection - meningitis and encephalitis.' },
  ];

  // Ophthalmology videos by Dr. Dibya Prabha
  const ophthalmologyVideos = [
    { id: 'KniyYGHP2g8', title: 'Conjunctivitis | Pink Eye', description: 'Conjunctivitis is a type of eye infection caused by virus or bacteria. It is highly contagious in nature. it mainly present as red eye, watering, gritty sensation, crusting, discharge.' },
    { id: 'TAsI7loKaeg', title: 'Cataract Symptoms', description: 'Understand the symptoms of cataract the surgery process.' },
    { id: 'nHxAgFrICsw', title: 'Pterygium/ Nakhuna', description: 'Pterygium is a common eye disease. It affects male and female both . It is mainly caused by sunlight, dust, smoke etc. Treatment is surgery.' },
  ];

  return (
    <section className="bg-background">
      {/* Hero Section */}
      <MaxWidthWrapper className="py-12 sm:py-16 lg:py-20">      
        {/* Header Section */}
      <PageHeader
        label="Learning Resources"
        title="Insights from Our Experts"
        subtitle="Explore insightful videos on brain, spine, nerve, and eye health from Dr. Yuvraj Lahre and Dr. Dibya Prabha, Neurovision Clinic's expert specialists."
      />

      {/* Neurology Videos Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Neurology Videos by Dr. Yuvraj Lahre</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {neurologyVideos.map((video) => (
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
          {/* View All Button */}
          <div className="mt-8 text-center">
            <a
              href="https://www.youtube.com/@dr.yuvrajneuro"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md bg-secondary text-secondary-foreground hover:bg-primary hover:text-white transition-colors"
            >
              View All Neurology Videos
            </a>
          </div>
        </div>
      </section>

      {/* Ophthalmology Videos Section */}
      <section className="py-12 px-4 sm:px-6 space-y-24 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Ophthalmology Videos by Dr. Dibya Prabha</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ophthalmologyVideos.map((video) => (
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
          {/* View All Button */}
          <div className="mt-8 text-center">
            <a
              href="https://www.youtube.com/@DrDibyaPrabha"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md bg-secondary text-secondary-foreground hover:bg-primary hover:text-white transition-colors"
            >
              View All Ophthalmology Videos
            </a>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      </MaxWidthWrapper>
      <CTA />
      </section>
  );
}