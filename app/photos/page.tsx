"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

type Photo = {
  id: number;
  title: string | null;
  image_url: string;
};

export default function PhotosPage() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");

  useEffect(() => {
    fetchPhotos();
  }, []);

  async function fetchPhotos() {
    const { data } = await supabase
      .from("photos")
      .select("*")
      .order("created_at", { ascending: false });

    setPhotos(data || []);
  }

  async function uploadPhoto() {
    if (!file) return;

    const fileName = `${Date.now()}-${file.name}`;

    const { error } = await supabase.storage
      .from("construction-photos")
      .upload(fileName, file);

    if (error) {
      alert(error.message);
      return;
    }

    const { data } = supabase.storage
      .from("construction-photos")
      .getPublicUrl(fileName);

    await supabase.from("photos").insert({
      title,
      image_url: data.publicUrl,
    });

    setFile(null);
    setTitle("");
    fetchPhotos();
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <main className="max-w-5xl mx-auto">
        <Link href="/" className="text-blue-600 hover:underline">
          ← Back to Dashboard
        </Link>

        <h1 className="text-4xl font-bold my-6">📸 Construction Photos</h1>

        {/* Upload */}
        <div className="bg-white p-4 rounded-lg shadow mb-8">
          <input
            type="text"
            placeholder="Photo title"
            className="border p-2 mr-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="file"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
          <button
            onClick={uploadPhoto}
            className="ml-2 bg-blue-600 text-white px-4 py-2 rounded"
          >
            Upload
          </button>
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((photo) => (
            <div key={photo.id} className="bg-white rounded shadow">
              <img
                src={photo.image_url}
                alt={photo.title || ""}
                className="w-full h-48 object-cover rounded-t"
              />
              <div className="p-2 text-sm">{photo.title}</div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
