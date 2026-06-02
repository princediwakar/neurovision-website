import { CLINIC } from "@/lib/seo-pages/constants";

export default function ClinicInfoBar() {
  return (
    <section className="bg-card text-foreground py-10 px-4 border-t">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center">{CLINIC.name}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div className="p-4">
            <div className="text-2xl mb-2">📍</div>
            <h3 className="font-semibold mb-1">Address</h3>
            <p className="text-muted-foreground text-sm">{CLINIC.address.full}</p>
            <a
              href={CLINIC.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary/80 text-sm hover:underline mt-1 inline-block"
            >
              View on Google Maps
            </a>
          </div>
          <div className="p-4">
            <div className="text-2xl mb-2">📞</div>
            <h3 className="font-semibold mb-1">Phone</h3>
            <a href={`tel:${CLINIC.phone}`} className="text-primary/80 hover:underline">
              {CLINIC.phoneDisplay}
            </a>
          </div>
          <div className="p-4">
            <div className="text-2xl mb-2">💬</div>
            <h3 className="font-semibold mb-1">WhatsApp</h3>
            <a
              href={CLINIC.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-400 dark:text-green-300 hover:underline"
            >
              Chat with us
            </a>
          </div>
          <div className="p-4">
            <div className="text-2xl mb-2">🕐</div>
            <h3 className="font-semibold mb-1">Hours</h3>
            <p className="text-muted-foreground text-sm">{CLINIC.hours.full}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
