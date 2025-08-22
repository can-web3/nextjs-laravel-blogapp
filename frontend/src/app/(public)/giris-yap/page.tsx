import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import LoginForm from "./LoginForm"

export default function Login() {
    return (
        <main className='my-16'>
            <Card className="w-full max-w-sm mx-auto">
                <CardHeader>
                    <CardTitle className="text-center text-xl">Giriş Yap</CardTitle>
                </CardHeader>
                <CardContent>
                    <LoginForm />
                </CardContent>
            </Card>
        </main>
    )
}
