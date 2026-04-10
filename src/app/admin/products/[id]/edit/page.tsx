"use client";

import { useState, useEffect, FormEvent } from "react";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface Category {
  id: string;
  name: string;
  slug: string;
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [longDescription, setLongDescription] = useState("");
  const [price, setPrice] = useState("");
  const [originalPrice, setOriginalPrice] = useState("");
  const [image, setImage] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [condition, setCondition] = useState("new");
  const [specs, setSpecs] = useState("");
  const [inStock, setInStock] = useState(true);
  const [featured, setFeatured] = useState(false);
  const [newArrival, setNewArrival] = useState(false);
  const [dealOfDay, setDealOfDay] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch(`/api/products/${id}`).then((r) => r.json()),
      fetch("/api/categories").then((r) => r.json()),
    ])
      .then(([product, cats]) => {
        setCategories(cats);
        setName(product.name);
        setSlug(product.slug);
        setDescription(product.description);
        setLongDescription(product.longDescription ?? "");
        setPrice(String(product.price));
        setOriginalPrice(product.originalPrice ? String(product.originalPrice) : "");
        setImage(product.image ?? "");
        setCategoryId(product.categoryId);
        setCondition(product.condition);
        setSpecs(product.specs ?? "");
        setInStock(product.inStock);
        setFeatured(product.featured);
        setNewArrival(product.newArrival);
        setDealOfDay(product.dealOfDay);
      })
      .catch(() => setError("Failed to load product"))
      .finally(() => setFetching(false));
  }, [id]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const body = {
        name,
        slug,
        description,
        longDescription: longDescription || null,
        price: parseFloat(price),
        originalPrice: originalPrice ? parseFloat(originalPrice) : null,
        image,
        categoryId,
        condition,
        specs: specs || null,
        inStock,
        featured,
        newArrival,
        dealOfDay,
      };

      const res = await fetch(`/api/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Failed to update product");
        return;
      }

      window.location.href = "/admin/products";
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  if (fetching) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-gray-200 border-t-brand-blue" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center gap-3">
        <Link
          href="/admin/products"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-brand-gray-400 transition hover:bg-brand-gray-100 hover:text-brand-gray-600"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h2 className="text-2xl font-bold text-brand-gray-900">Edit Product</h2>
      </div>

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border border-brand-gray-200 bg-white p-6"
      >
        {/* Name & Slug */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-brand-gray-700">
              Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setSlug(slugify(e.target.value));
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
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="w-full rounded-lg border border-brand-gray-300 px-3.5 py-2.5 text-sm text-brand-gray-900 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-brand-gray-700">
            Description
          </label>
          <textarea
            required
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-lg border border-brand-gray-300 px-3.5 py-2.5 text-sm text-brand-gray-900 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
          />
        </div>

        {/* Long Description */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-brand-gray-700">
            Long Description
          </label>
          <textarea
            rows={4}
            value={longDescription}
            onChange={(e) => setLongDescription(e.target.value)}
            className="w-full rounded-lg border border-brand-gray-300 px-3.5 py-2.5 text-sm text-brand-gray-900 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
          />
        </div>

        {/* Price & Original Price */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-brand-gray-700">
              Price (ZAR)
            </label>
            <input
              type="number"
              required
              step="0.01"
              min="0"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full rounded-lg border border-brand-gray-300 px-3.5 py-2.5 text-sm text-brand-gray-900 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-brand-gray-700">
              Original Price (ZAR)
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={originalPrice}
              onChange={(e) => setOriginalPrice(e.target.value)}
              placeholder="Leave empty if no discount"
              className="w-full rounded-lg border border-brand-gray-300 px-3.5 py-2.5 text-sm text-brand-gray-900 placeholder:text-brand-gray-400 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
            />
          </div>
        </div>

        {/* Image URL */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-brand-gray-700">
            Image URL
          </label>
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="https://example.com/image.jpg"
            className="w-full rounded-lg border border-brand-gray-300 px-3.5 py-2.5 text-sm text-brand-gray-900 placeholder:text-brand-gray-400 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
          />
        </div>

        {/* Category & Condition */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-brand-gray-700">
              Category
            </label>
            <select
              required
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full rounded-lg border border-brand-gray-300 px-3.5 py-2.5 text-sm text-brand-gray-900 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-brand-gray-700">
              Condition
            </label>
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              className="w-full rounded-lg border border-brand-gray-300 px-3.5 py-2.5 text-sm text-brand-gray-900 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
            >
              <option value="new">New</option>
              <option value="refurbished">Refurbished</option>
              <option value="preloved">Preloved</option>
            </select>
          </div>
        </div>

        {/* Specs */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-brand-gray-700">
            Specs (JSON)
          </label>
          <textarea
            rows={3}
            value={specs}
            onChange={(e) => setSpecs(e.target.value)}
            placeholder='{"processor": "Intel i5", "ram": "8GB"}'
            className="w-full rounded-lg border border-brand-gray-300 px-3.5 py-2.5 font-mono text-sm text-brand-gray-900 placeholder:text-brand-gray-400 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
          />
        </div>

        {/* Checkboxes */}
        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-sm text-brand-gray-700">
            <input
              type="checkbox"
              checked={inStock}
              onChange={(e) => setInStock(e.target.checked)}
              className="h-4 w-4 rounded border-brand-gray-300 text-brand-blue focus:ring-brand-blue/20"
            />
            In Stock
          </label>
          <label className="flex items-center gap-2 text-sm text-brand-gray-700">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="h-4 w-4 rounded border-brand-gray-300 text-brand-blue focus:ring-brand-blue/20"
            />
            Featured
          </label>
          <label className="flex items-center gap-2 text-sm text-brand-gray-700">
            <input
              type="checkbox"
              checked={newArrival}
              onChange={(e) => setNewArrival(e.target.checked)}
              className="h-4 w-4 rounded border-brand-gray-300 text-brand-blue focus:ring-brand-blue/20"
            />
            New Arrival
          </label>
          <label className="flex items-center gap-2 text-sm text-brand-gray-700">
            <input
              type="checkbox"
              checked={dealOfDay}
              onChange={(e) => setDealOfDay(e.target.checked)}
              className="h-4 w-4 rounded border-brand-gray-300 text-brand-blue focus:ring-brand-blue/20"
            />
            Deal of the Day
          </label>
        </div>

        {/* Submit */}
        <div className="flex justify-end gap-3 border-t border-brand-gray-100 pt-6">
          <Link
            href="/admin/products"
            className="rounded-lg border border-brand-gray-300 px-4 py-2.5 text-sm font-medium text-brand-gray-700 transition hover:bg-brand-gray-50"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-brand-blue px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-blue-light disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
