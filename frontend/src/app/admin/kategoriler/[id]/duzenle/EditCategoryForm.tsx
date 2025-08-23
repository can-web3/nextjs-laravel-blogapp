"use client"

import axiosAdmin from "@/axios/axiosAdmin"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useFormik } from "formik"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"

export default function EditCategoryForm({ id, category }: { id: number, category: { id: number, name: string } }) {
  const router = useRouter()
  const { handleSubmit, handleChange, setErrors, values, errors } = useFormik({
    initialValues: {
      name: category.name
    }, 
    onSubmit: async values => {
      try{
        const newValues = {
            _method: 'PATCH',
            name: values.name
        }
        const res = await axiosAdmin.post(`/categories/${id}`, newValues)
        toast.success('Kategori başarıyla güncellendi.')
        setTimeout(() => {
          router.push('/admin/kategoriler')
        }, 1200)
      }catch(err: any){
        console.log('err', err)
        if(err.status === 422){
          setErrors(err.response.data.errors)
        }
      }
    }
  })

  return (
    <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-6">
        <div className="grid gap-2">
            <Label htmlFor="name">Adı</Label>
            <Input 
            id="name" 
            type="text" 
            name="name"
            onChange={handleChange}
            value={values.name}
            />
            { errors.name && <div className="text-red-500">{errors.name}</div> }
        </div>

        <div className="flex flex-col gap-2">
            <Button type="submit">Düzenle</Button>
        </div>
        </div>
    </form>
  )
}
