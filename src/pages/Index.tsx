import { Link } from "react-router-dom";
import { Sparkles, StickyNote, Lock, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="min-h-screen">
      <header className="container mx-auto py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-playful">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold" style={{ fontFamily: "'Fredoka', sans-serif" }}>Noteful</span>
        </div>
        <Link to="/auth">
          <Button variant="ghost" className="rounded-full">Sign In</Button>
        </Link>
      </header>

      <main>
        <section className="container mx-auto py-16 md:py-24 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/40 text-foreground/80 text-sm mb-6 animate-float-in">
            <Sparkles className="w-4 h-4" /> Your colorful thinking space
          </div>
          <h1
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent leading-tight"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            Notes that spark joy
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Capture every fleeting idea in delightful sticky notes. Sign up free, write from anywhere, and watch your thoughts come to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/auth">
              <Button size="lg" className="bg-gradient-primary text-primary-foreground rounded-full shadow-playful hover:opacity-90 transition-bounce h-14 px-8 text-lg">
                Get started free
              </Button>
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { c: "bg-note-yellow", t: "Ideas" },
              { c: "bg-note-pink", t: "Lists" },
              { c: "bg-note-blue", t: "Plans" },
              { c: "bg-note-green", t: "Dreams" },
            ].map((n, i) => (
              <div
                key={n.t}
                className={`${n.c} rounded-2xl p-6 shadow-note ${i % 2 === 0 ? "-rotate-2" : "rotate-2"} hover:rotate-0 transition-bounce`}
              >
                <p className="font-bold text-lg" style={{ fontFamily: "'Fredoka', sans-serif" }}>{n.t}</p>
                <p className="text-sm text-foreground/70 mt-1">All in one place</p>
              </div>
            ))}
          </div>
        </section>

        <section className="container mx-auto py-16">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: StickyNote, title: "Colorful & playful", desc: "Six vibrant note colors, gentle rotations, satisfying interactions." },
              { icon: Lock, title: "Private & secure", desc: "Your notes are yours alone. Protected by industry-standard auth." },
              { icon: Zap, title: "Fast & always synced", desc: "Cloud-backed so your thoughts follow you to every device." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-card rounded-3xl p-6 shadow-soft border border-border hover:shadow-playful transition-bounce">
                <div className="w-12 h-12 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-playful mb-4">
                  <Icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-bold text-xl mb-2" style={{ fontFamily: "'Fredoka', sans-serif" }}>{title}</h3>
                <p className="text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="container mx-auto py-10 text-center text-muted-foreground text-sm">
        Made with 💜 — Noteful
      </footer>
    </div>
  );
};

export default Index;
