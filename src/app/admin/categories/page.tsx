"use client";

import { useState, useEffect, FormEvent } from "react";
import { Plus, Pencil, Trash2, X, Check } from "lucide-react";

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  _count: { products: number };
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // New category form
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newSlug, setNewSlug] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newIcon, setNewIcon] = useState("");
  const [creating, setCreating] = useState(false);

  // Inline edit
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editSlug, setEditSlug] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editIcon, setEditIcon] = useState("");
  const [saving, setSaving] = useState(false);

  async function fetchCategories() {
    try {
      const res = await fetch("/api/categories");
      const data = await res.json();
      setCategories(data);
    } catch {
      setError("Failed to load categories");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setCreating(true);
    setError("");

    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newName,
          slug: newSlug,
          description: newDescription,
          icon: newIcon || "Package",
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Failed to create category");
        return;
      }

      setNewName("");
      setNewSlug("");
      setNewDescription("");
      setNewIcon("");
      setShowForm(false);
      await fetchCategories();
    } catch {
      setError("Something went wrong");
    } finally {
      setCreating(false);
    }
  }

  function startEdit(cat: Category) {
    setEditingId(cat.id);
    setEditName(cat.name);
    setEditSlug(cat.slug);
    setEditDescription(cat.description);
    setEditIcon(cat.icon);
  }

  async function handleUpdate(catId: string) {
    setSaving(true);
    setError("");

    try {
      const res = await fetch(`/api/categories/${catId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: editName,
          slug: editSlug,
          description: editDescription,
          icon: editIcon,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Failed to update category");
        return;
      }

      setEditingId(null);
      await fetchCategories();
    } catch {
      setError("Something went wrong");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(catId: string, catName: string) {
    if (!confirm(`Delete "${catName}"? This action cannot be undone.`)) return;

    try {
      const res = await fetch(`/api/categories/${catId}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json();
        alert(data.error || "Failed to delete category");
        return;
      }
      await fetchCategories();
    } catch {
      alert("Failed to delete category");
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-gray-200 border-t-brand-blue" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-brand-gray-900">Categories</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-blue px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-blue-light"
        >
          {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showForm ? "Cancel" : "New Category"}
        </button>
      </div>

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* New category form */}
      {showForm && (
        <form
          onSubmit={handleCreate}
          className="mb-6 rounded-xl border border-brand-gray-200 bg-white p-6"
        >
          <h3 className="mb-4 font-semibold text-brand-gray-900">
            Add New Category
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-brand-gray-700">
                Name
              </label>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => {
                  setNewName(e.target.value);
                  setNewSlug(slugify(e.target.value));
                }}
                className="w-full rounded-lg border border-brand-gray-300 px-3.5 py-2.5 text-sm text-brand-gray-900 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-brand-gray-700">
                Slug
              </label>
              <input
                type="text"
                required
                value={newSlug}
                onChange={(e) => setNewSlug(e.target.value)}
                className="w-full rounded-lg border border-brand-gray-300 px-3.5 py-2.5 text-sm text-brand-gray-900 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-brand-gray-700">
                Description
              </label>
              <input
                type="text"
                required
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                className="w-full rounded-lg border border-brand-gray-300 px-3.5 py-2.5 text-sm text-brand-gray-900 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-brand-gray-700">
                Icon name
              </label>
              <input
                type="text"
                value={newIcon}
                onChange={(e) => setNewIcon(e.target.value)}
                placeholder="e.g. Monitor, Cpu, HardDrive"
                className="w-full rounded-lg border border-brand-gray-300 px-3.5 py-2.5 text-sm text-brand-gray-900 placeholder:text-brand-gray-400 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
              />
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              disabled={creating}
              className="rounded-lg bg-brand-blue px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-blue-light disabled:opacity-50"
            >
              {creating ? "Creating..." : "Create Category"}
            </button>
          </div>
        </form>
      )}

      {/* Categories table */}
      <div className="overflow-hidden rounded-xl border border-brand-gray-200 bg-white">
        {categories.length === 0 ? (
          <div className="px-6 py-12 text-center text-brand-gray-400">
            No categories yet. Create your first one.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-brand-gray-100 text-left text-brand-gray-500">
                  <th className="px-6 py-3 font-medium">Name</th>
                  <th className="px-6 py-3 font-medium">Slug</th>
                  <th className="px-6 py-3 font-medium">Description</th>
                  <th className="px-6 py-3 font-medium">Products</th>
                  <th className="px-6 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat) => (
                  <tr
                    key={cat.id}
                    className="border-b border-brand-gray-50 last:border-0"
                  >
                    {editingId === cat.id ? (
                      <>
                        <td className="px-6 py-2">
                          <input
                            type="text"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="w-full rounded border border-brand-gray-300 px-2 py-1.5 text-sm focus:border-brand-blue focus:outline-none"
                          />
                        </td>
                        <td className="px-6 py-2">
                          <input
                            type="text"
                            value={editSlug}
                            onChange={(e) => setEditSlug(e.target.value)}
                            className="w-full rounded border border-brand-gray-300 px-2 py-1.5 text-sm focus:border-brand-blue focus:outline-none"
                          />
                        </td>
                        <td className="px-6 py-2">
                          <input
                            type="text"
                            value={editDescription}
                            onChange={(e) => setEditDescription(e.target.value)}
                            className="w-full rounded border border-brand-gray-300 px-2 py-1.5 text-sm focus:border-brand-blue focus:outline-none"
                          />
                        </td>
                        <td className="px-6 py-3 text-brand-gray-500">
                          {cat._count.products}
                        </td>
                        <td className="px-6 py-2">
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => handleUpdate(cat.id)}
                              disabled={saving}
                              className="rounded-lg p-1.5 text-emerald-600 transition hover:bg-emerald-50 disabled:opacity-50"
                            >
                              <Check className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="rounded-lg p-1.5 text-brand-gray-400 transition hover:bg-brand-gray-100"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="px-6 py-3 font-medium text-brand-gray-900">
                          {cat.name}
                        </td>
                        <td className="px-6 py-3 font-mono text-xs text-brand-gray-500">
                          {cat.slug}
                        </td>
                        <td className="max-w-xs truncate px-6 py-3 text-brand-gray-600">
                          {cat.description}
                        </td>
                        <td className="px-6 py-3 text-brand-gray-500">
                          {cat._count.products}
                        </td>
                        <td className="px-6 py-3">
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => startEdit(cat)}
                              className="rounded-lg p-1.5 text-brand-gray-400 transition hover:bg-brand-gray-100 hover:text-brand-blue"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(cat.id, cat.name)}
                              className="rounded-lg p-1.5 text-brand-gray-400 transition hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
