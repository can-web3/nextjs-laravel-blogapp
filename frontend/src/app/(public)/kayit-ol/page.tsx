import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Link from "next/link"
import RegisterForm from "./RegisterForm"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Kayıt Ol",
    description: "Kullanıcı kayıt sayfası"
}

export default function Register() {
    return (
        <main className='my-16'>
            <Card className="w-full max-w-sm mx-auto">
                <CardHeader>
                    <CardTitle className="text-center text-xl">Kayıt Ol</CardTitle>
                </CardHeader>
                <CardContent>
                    <RegisterForm />
                </CardContent>
            </Card>
        </main>
    )
}
