"use client"

import { Button } from "@/components/ui/button";
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from "next/link";
import axiosAdmin from "@/axios/axiosAdmin";
import { useEffect, useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { toast } from "react-toastify";

export default function AdminCategories() {
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [isOpenDeleteDialog, setIsOpenDeleteDialog] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const getCategories = async () => {
    try {
      const { data: { categories } } = await axiosAdmin.get("/categories");
      setCategories(categories)
    } catch (err) {
      console.log(err);
    }
  }

  const handleDeleteDialog = async ({ id, name }) => {
    setIsOpenDeleteDialog(true)
    setSelectedCategory({ id, name })
  }

  const handleDeleteCategory = async id => {
    if (!selectedCategory) return;

    try {
      await axiosAdmin.delete(`/categories/${id}`);
      toast.success(`${selectedCategory?.name} kategorisi silindi.`);
      await getCategories();
      setIsOpenDeleteDialog(false);
      setSelectedCategory(null);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    (async () => {
      await getCategories();
      setLoading(false)
    })()
  }, [])  

  if(loading) return <div>Loading...</div>

  return (
    <>
      <AlertDialog open={isOpenDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Silinsin mi?</AlertDialogTitle>
            <AlertDialogDescription>
              {`${selectedCategory?.name} kategorisini silmek istiyor musunuz?`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setIsOpenDeleteDialog(false)}>Kapat</AlertDialogCancel>
            <AlertDialogAction onClick={() => handleDeleteCategory(selectedCategory?.id)}>Kaldır</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Kategoriler</h1>
        <Button asChild>
          <Link href="/admin/kategoriler/ekle">Ekle</Link>
        </Button>
      </div>
      
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="">Adı</TableHead>
            <TableHead className="text-right">İşlemler</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {categories.map((category: { id: number; name: string; }) => (
            <TableRow key={category.id}>
              <TableCell className="font-medium">{category.name}</TableCell>
              <TableCell className="text-right">
                <Button variant="outline" asChild>
                  <Link href={`/admin/kategoriler/${category.id}/duzenle`}>Düzenle</Link>
                </Button>
                <Button variant="destructive" onClick={() => handleDeleteDialog(category)}>
                  Sil
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  )
}
