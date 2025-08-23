import { Card, CardContent } from "@/components/ui/card"
import CreateCategoryForm from "./CreateCategoryForm"

export default function CreateCategory() {
  return (
    <main className="min-h-dvh">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Kategori Ekle</h1>
      </div>

      <div className="flex min-h-dvh">
        <Card className="w-full h-dvh rounded-none shadow-none">
          <CardContent>
            <CreateCategoryForm />
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
