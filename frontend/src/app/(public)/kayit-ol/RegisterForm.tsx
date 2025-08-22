"use client"

import axiosGuest from "@/axios/axiosGuest"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { registerValidation } from "@/validations/registerValidation"
import { useFormik } from "formik"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"

export default function RegisterForm() {
    const router = useRouter();
    const { handleSubmit, handleChange, setErrors, values, errors } = useFormik({
        initialValues: {
            username: '',
            email: '',
            password: '',
            repassword: ''
        },
        validationSchema: registerValidation,
        validateOnChange: false, 
        validateOnBlur: false,
        onSubmit: async values => {
            try{
                const res = await axiosGuest.post('/auth/register', values)
                console.log('kayıt başarılı')
                toast.success('Kayıt başarılı')
                setTimeout(() => {
                    router.push('/giris-yap')
                }, 1200)
            }catch(err: any){
                console.log('err', err)
                if(err.status === 422){
                    setErrors(err.response.data.errors)
                }
                console.error('Error:', err)
            }
        }
    })

    return (
        <form id="register-form" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
                {/* username */}
                <div className="grid gap-2">
                    <Label htmlFor="username">Kullanıcı Adı:</Label>
                    <Input
                        id="username"
                        type="text"
                        name="username"
                        onChange={handleChange}
                        value={values.username}
                        required
                    />
                    { errors.username && (
                        <p className="text-sm text-red-600">{errors.username}</p>
                    ) }
                </div>

                {/* email */}
                <div className="grid gap-2">
                    <Label htmlFor="email">E-posta:</Label>
                    <Input
                        id="email"
                        type="email"
                        name="email"
                        onChange={handleChange}
                        value={values.email}
                        required
                    />
                    { errors.email && (
                        <p className="text-sm text-red-600">{errors.email}</p>
                    ) }
                </div>

                {/* password */}
                <div className="grid gap-2">
                    <Label htmlFor="password">Parola:</Label>
                    <Input 
                        id="password" 
                        type="password" 
                        name="password"
                        onChange={handleChange}
                        value={values.password}
                        required 
                    />
                    { errors.password && (
                        <p className="text-sm text-red-600">{errors.password}</p>
                    ) }
                </div>

                {/* repassword */}
                <div className="grid gap-2">
                    <Label htmlFor="repassword">Parola (Tekrar):</Label>
                    <Input
                        id="repassword"
                        type="password"
                        name="repassword"
                        onChange={handleChange}
                        value={values.repassword}
                        required
                    />
                    { errors.repassword && (
                        <p className="text-sm text-red-600">{errors.repassword}</p>
                    ) }
                </div>

                <div className="flex flex-col gap-2">
                    <Button type="submit" form="register-form" className="w-full">
                        Kayıt Ol
                    </Button>
                    <Button variant="outline" className="w-full" asChild>
                        <Link href="/giris-yap">Giriş Yap'a git</Link>
                    </Button>
                </div>
            </div>
        </form>
    )
}
