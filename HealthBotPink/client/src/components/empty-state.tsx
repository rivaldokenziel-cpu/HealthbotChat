import { Heart, MessageCircle, Shield, Sparkles } from "lucide-react";

export function EmptyState() {
  const suggestions = [
    {
      icon: Heart,
      title: "Kesehatan Umum",
      description: "Tanyakan tentang gaya hidup sehat",
    },
    {
      icon: Sparkles,
      title: "Nutrisi",
      description: "Konsultasi diet dan nutrisi",
    },
    {
      icon: Shield,
      title: "Pencegahan",
      description: "Tips pencegahan penyakit",
    },
    {
      icon: MessageCircle,
      title: "Konsultasi",
      description: "Diskusi keluhan kesehatan",
    },
  ];

  return (
    <div className="flex h-full flex-col items-center justify-center px-4 py-12" data-testid="empty-state">
      <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
        <Heart className="h-12 w-12 text-primary" fill="currentColor" />
      </div>

      <h2 className="mb-2 text-center text-2xl font-semibold text-foreground sm:text-3xl">
        Selamat Datang di HealthBot
      </h2>
      <p className="mb-12 max-w-md text-center text-sm text-muted-foreground sm:text-base">
        Asisten kesehatan AI yang siap membantu menjawab pertanyaan Anda seputar kesehatan dan
        kesejahteraan
      </p>

      <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
        {suggestions.map((suggestion) => (
          <div
            key={suggestion.title}
            className="flex gap-4 rounded-xl border border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5 p-6 transition-all hover-elevate"
            data-testid={`suggestion-${suggestion.title.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <suggestion.icon className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="mb-1 font-semibold text-foreground">{suggestion.title}</h3>
              <p className="text-sm text-muted-foreground">{suggestion.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-lg bg-muted/50 px-6 py-4">
        <p className="text-center text-xs text-muted-foreground">
          <strong>Catatan:</strong> HealthBot adalah asisten AI untuk informasi umum. Untuk diagnosis
          dan pengobatan, selalu konsultasikan dengan profesional kesehatan.
        </p>
      </div>
    </div>
  );
}
