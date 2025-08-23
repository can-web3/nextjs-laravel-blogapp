"use client";

import { Card, CardContent } from "@/components/ui/card";
import EditCategoryForm from "./EditCategoryForm";
import { useEffect, useState } from "react";
import axiosAdmin from "@/axios/axiosAdmin";
import { useParams } from "next/navigation";

type Category = {
  id: number;
  name: string;
};

export default function EditCategory() {
  const params = useParams<{ id: string }>();
  const id = params?.id; 
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<Category | null>(null);

  useEffect(() => {
    const getCategoryById = async (categoryId: string) => {
      try {
        setLoading(true);
        const res = await axiosAdmin.get(`/categories/${categoryId}`);
        setCategory(res.data.category);
      } catch (e) {
        console.error(e);
        setCategory(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) getCategoryById(id);
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!category) return <div>Kategori bulunamadı.</div>;

  return (
    <main className="min-h-dvh">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Kategori Düzenle</h1>
      </div>

      <div className="flex min-h-dvh">
        <Card className="w-full h-dvh rounded-none shadow-none">
          <CardContent>
            <EditCategoryForm
              id={category.id}
              category={category}
            />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
