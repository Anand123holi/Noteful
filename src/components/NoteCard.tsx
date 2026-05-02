import { useState } from "react";
import { Trash2, Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { format } from "date-fns";

export interface Note {
  id: string;
  title: string;
  content: string;
  color: string;
  updated_at: string;
}

const COLOR_CLASSES: Record<string, string> = {
  yellow: "bg-note-yellow",
  pink: "bg-note-pink",
  blue: "bg-note-blue",
  green: "bg-note-green",
  purple: "bg-note-purple",
  orange: "bg-note-orange",
};

const ROTATIONS = ["-rotate-1", "rotate-1", "-rotate-2", "rotate-2", "rotate-0"];

interface Props {
  note: Note;
  index: number;
  onUpdate: (id: string, fields: Partial<Note>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const NoteCard = ({ note, index, onUpdate, onDelete }: Props) => {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [saving, setSaving] = useState(false);

  const colorClass = COLOR_CLASSES[note.color] ?? COLOR_CLASSES.yellow;
  const rotation = ROTATIONS[index % ROTATIONS.length];

  const handleSave = async () => {
    setSaving(true);
    await onUpdate(note.id, { title: title.trim(), content: content.trim() });
    setSaving(false);
    setEditing(false);
  };

  const handleCancel = () => {
    setTitle(note.title);
    setContent(note.content);
    setEditing(false);
  };

  return (
    <div
      className={`${colorClass} ${editing ? "rotate-0 scale-105" : rotation} rounded-2xl p-5 shadow-note transition-bounce hover:scale-105 hover:rotate-0 animate-float-in flex flex-col min-h-[200px]`}
    >
      {editing ? (
        <>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            maxLength={100}
            className="mb-2 bg-white/60 border-0 font-bold text-lg focus-visible:ring-2"
          />
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write something delightful..."
            maxLength={2000}
            className="flex-1 bg-white/60 border-0 resize-none min-h-[100px]"
          />
          <div className="flex gap-2 mt-3">
            <Button size="sm" onClick={handleSave} disabled={saving} className="bg-foreground text-background hover:bg-foreground/80 rounded-full flex-1">
              <Save className="w-4 h-4 mr-1" /> Save
            </Button>
            <Button size="sm" variant="ghost" onClick={handleCancel} className="rounded-full">
              <X className="w-4 h-4" />
            </Button>
          </div>
        </>
      ) : (
        <div className="flex flex-col h-full cursor-pointer" onClick={() => setEditing(true)}>
          <div className="flex justify-between items-start gap-2 mb-2">
            <h3 className="font-bold text-lg text-foreground break-words flex-1" style={{ fontFamily: "'Fredoka', sans-serif" }}>
              {note.title || "Untitled"}
            </h3>
            <button
              onClick={(e) => { e.stopPropagation(); onDelete(note.id); }}
              className="text-foreground/40 hover:text-destructive transition-colors p-1 -mt-1 -mr-1"
              aria-label="Delete note"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          <p className="text-foreground/80 whitespace-pre-wrap break-words flex-1 text-sm">
            {note.content || "Click to add content..."}
          </p>
          <p className="text-xs text-foreground/50 mt-3">
            {format(new Date(note.updated_at), "MMM d, h:mm a")}
          </p>
        </div>
      )}
    </div>
  );
};

export default NoteCard;
