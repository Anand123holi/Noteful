import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, LogOut, Sparkles, StickyNote } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import NoteCard, { Note } from "@/components/NoteCard";
import { toast } from "sonner";

const COLORS = ["yellow", "pink", "blue", "green", "purple", "orange"];

const Notes = () => {
  const navigate = useNavigate();
  const { user, loading, signOut } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (!loading && !user) navigate("/auth", { replace: true });
  }, [user, loading, navigate]);

  useEffect(() => {
    if (!user) return;
    fetchNotes();
  }, [user]);

  const fetchNotes = async () => {
    setFetching(true);
    const { data, error } = await supabase
      .from("notes")
      .select("id, title, content, color, updated_at")
      .order("updated_at", { ascending: false });
    if (error) {
      toast.error("Could not load notes");
    } else {
      setNotes(data ?? []);
    }
    setFetching(false);
  };

  const handleAdd = async () => {
    if (!user) return;
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    const { data, error } = await supabase
      .from("notes")
      .insert({ user_id: user.id, title: "New note", content: "", color })
      .select("id, title, content, color, updated_at")
      .single();
    if (error || !data) {
      toast.error("Could not create note");
      return;
    }
    setNotes((prev) => [data, ...prev]);
    toast.success("Note added! ✨");
  };

  const handleUpdate = async (id: string, fields: Partial<Note>) => {
    const { data, error } = await supabase
      .from("notes")
      .update(fields)
      .eq("id", id)
      .select("id, title, content, color, updated_at")
      .single();
    if (error || !data) {
      toast.error("Could not save note");
      return;
    }
    setNotes((prev) => prev.map((n) => (n.id === id ? data : n)));
    toast.success("Saved!");
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("notes").delete().eq("id", id);
    if (error) {
      toast.error("Could not delete note");
      return;
    }
    setNotes((prev) => prev.filter((n) => n.id !== id));
    toast.success("Note deleted");
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/", { replace: true });
  };

  if (loading || !user) {
    return <div className="min-h-screen flex items-center justify-center text-muted-foreground">Loading...</div>;
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 backdrop-blur-md bg-background/70 border-b border-border">
        <div className="container mx-auto flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-playful">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold" style={{ fontFamily: "'Fredoka', sans-serif" }}>Noteful</span>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={handleAdd} className="bg-gradient-primary text-primary-foreground rounded-full shadow-playful hover:opacity-90 transition-bounce">
              <Plus className="w-4 h-4 mr-1" /> New Note
            </Button>
            <Button onClick={handleSignOut} variant="ghost" size="icon" className="rounded-full" aria-label="Sign out">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto py-8">
        <div className="mb-6">
          <h1 className="text-3xl md:text-4xl font-bold mb-1" style={{ fontFamily: "'Fredoka', sans-serif" }}>
            Hey there! 👋
          </h1>
          <p className="text-muted-foreground">{notes.length} {notes.length === 1 ? "note" : "notes"} in your collection</p>
        </div>

        {fetching ? (
          <div className="text-center py-20 text-muted-foreground">Loading your notes...</div>
        ) : notes.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex w-20 h-20 rounded-3xl bg-gradient-primary items-center justify-center shadow-playful mb-4 animate-wiggle">
              <StickyNote className="w-10 h-10 text-primary-foreground" />
            </div>
            <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Fredoka', sans-serif" }}>No notes yet!</h2>
            <p className="text-muted-foreground mb-6">Tap the button to capture your first thought.</p>
            <Button onClick={handleAdd} size="lg" className="bg-gradient-primary text-primary-foreground rounded-full shadow-playful hover:opacity-90 transition-bounce">
              <Plus className="w-5 h-5 mr-1" /> Create your first note
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {notes.map((note, i) => (
              <NoteCard key={note.id} note={note} index={i} onUpdate={handleUpdate} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Notes;
