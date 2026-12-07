import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Search, FileText } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import {
  listNotes,
  createNote,
  updateNote,
  deleteNote,
} from "../services/notesService.js";
import { NOTE_TYPES, buildContent, parseContent } from "../lib/noteType.js";

const blank = { id: null, title: "", type: NOTE_TYPES[0], body: "" };

const TYPE_STYLES = {
  "Lecture Notes": "bg-accent/15 text-accent border-accent/30",
  Programming: "bg-teal-400/15 text-teal-300 border-teal-400/30",
  Assignment: "bg-slate-300/10 text-slate-200 border-slate-300/25",
  "Exam Preparation": "bg-lime-200/15 text-lime-100 border-lime-200/35",
  Research: "bg-stone-300/10 text-stone-200 border-stone-300/25",
  Personal: "bg-zinc-400/10 text-zinc-300 border-zinc-400/25",
};

export default function Notes() {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [confirmId, setConfirmId] = useState(null);

  async function load() {
    setLoading(true);
    try {
      setNotes(await listNotes(user.uid));
    } catch {
      toast.error("Could not load notes");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [user.uid]);

  const parsed = useMemo(
    () => notes.map((n) => ({ ...n, ...parseContent(n.content) })),
    [notes],
  );

  const shown = parsed.filter(
    (n) =>
      (filter === "All" || n.type === filter) &&
      `${n.title} ${n.body}`.toLowerCase().includes(query.toLowerCase()),
  );

  async function onSave(e) {
    e.preventDefault();
    if (!form.title.trim()) return toast.error("Title is required");
    setSaving(true);
    try {
      const payload = {
        title: form.title.trim(),
        content: buildContent(form.type, form.body.trim()),
      };
      if (form.id) await updateNote(form.id, payload);
      else await createNote(user.uid, payload);
      toast.success(form.id ? "Note updated" : "Note created");
      setForm(null);
      await load();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function onDelete(id) {
    try {
      await deleteNote(id);
      toast.success("Note deleted");
      setConfirmId(null);
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  return (
    <div className="animate-fadeUp space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">My Notes</h1>
          <p className="text-muted">
            {notes.length} note{notes.length === 1 ? "" : "s"} in your workspace
          </p>
        </div>
        <button className="btn-primary" onClick={() => setForm({ ...blank })}>
          <Plus size={16} /> New note
        </button>
      </div>

      {form && (
        <form onSubmit={onSave} className="glass space-y-4 !p-6">
          <h2 className="font-semibold">
            {form.id ? "Edit note" : "New note"}
          </h2>
          <div className="grid gap-4 sm:grid-cols-[1fr_14rem]">
            <input
              className="input"
              placeholder="Note title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <select
              className="input"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            >
              {NOTE_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <textarea
            className="input min-h-36"
            placeholder="Write your note…"
            value={form.body}
            onChange={(e) => setForm({ ...form, body: e.target.value })}
          />
          <div className="flex gap-2">
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? "Saving…" : "Save note"}
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => setForm(null)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="glass flex flex-col gap-3 !p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            size={16}
          />
          <input
            className="input !pl-10"
            placeholder="Search title or content"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          className="input sm:w-56"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All</option>
          {NOTE_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="text-muted">Loading notes…</p>
      ) : notes.length === 0 ? (
        <div className="card flex flex-col items-center py-14 text-center">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-accent/15 text-accent">
            <FileText size={28} />
          </div>
          <p className="mt-4 text-lg font-semibold">Your workspace is empty</p>
          <p className="text-muted">
            Start with your first lecture summary or exam note.
          </p>
          <button
            className="btn-primary mt-5"
            onClick={() => setForm({ ...blank })}
          >
            Create your first note
          </button>
        </div>
      ) : shown.length === 0 ? (
        <p className="py-10 text-center text-muted">
          No notes match your search or filter.
        </p>
      ) : (
        <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((n) => (
            <li
              key={n.id}
              className="card relative flex flex-col overflow-hidden !p-5"
            >
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent to-lime-300"
              />
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${TYPE_STYLES[n.type] ?? TYPE_STYLES.Personal}`}
                >
                  {n.type}
                </span>
                <div className="flex gap-1">
                  <button
                    className="btn-ghost !p-2"
                    aria-label="Edit"
                    onClick={() =>
                      setForm({
                        id: n.id,
                        title: n.title,
                        type: n.type,
                        body: n.body,
                      })
                    }
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    className="btn-ghost !p-2 hover:!text-red-400"
                    aria-label="Delete"
                    onClick={() => setConfirmId(n.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <h2 className="mt-3 text-lg font-semibold">{n.title}</h2>
              <p className="mt-2 line-clamp-4 whitespace-pre-wrap text-sm leading-relaxed text-muted">
                {n.body}
              </p>
              {confirmId === n.id && (
                <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/5 p-3 text-sm">
                  <span>Delete this note?</span>
                  <button
                    className="rounded-lg bg-red-500 px-3 py-1 font-semibold text-white"
                    onClick={() => onDelete(n.id)}
                  >
                    Delete
                  </button>
                  <button
                    className="btn-ghost !py-1 !px-3"
                    onClick={() => setConfirmId(null)}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
