<?php

namespace App\Exceptions;

use Illuminate\Auth\AuthenticationException;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Foundation\Exceptions\Handler as ExceptionHandler;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Symfony\Component\HttpKernel\Exception\AccessDeniedHttpException;
use Symfony\Component\HttpKernel\Exception\UnauthorizedHttpException;
use Symfony\Component\HttpKernel\Exception\MethodNotAllowedHttpException;
use Symfony\Component\HttpKernel\Exception\TooManyRequestsHttpException;
use Throwable;

class Handler extends ExceptionHandler
{
    /**
     * The list of the inputs that are never flashed to the session on validation exceptions.
     *
     * @var array<int, string>
     */
    protected $dontFlash = [
        'current_password',
        'password',
        'password_confirmation',
    ];

    /**
     * Register the exception handling callbacks for the application.
     */
    public function register(): void
    {
        $this->reportable(function (Throwable $e) {
            //
        });
    }

    public function render($request, Throwable $exception)
    {
        // API isteği mi kontrol et (JSON bekliyorsa)
        if ($request->expectsJson()) {

            // 🔴 401 - Unauthorized (login gerekli)
            if ($exception instanceof UnauthorizedHttpException || $exception instanceof AuthenticationException) {
                return response()->json([
                    'message' => 'Yetkisiz erişim. Lütfen giriş yapın.'
                ], 401);
            }

            // 🔒 403 - Forbidden (izin yok)
            if ($exception instanceof AccessDeniedHttpException) {
                return response()->json([
                    'message' => 'Bu işlemi yapmaya yetkiniz yok.'
                ], 403);
            }

            // ❌ 404 - Not Found (route veya model yok)
            if ($exception instanceof NotFoundHttpException || $exception instanceof ModelNotFoundException) {
                return response()->json([
                    'message' => 'Aradığınız kaynak bulunamadı.'
                ], 404);
            }

            // 🚫 405 - Method Not Allowed
            if ($exception instanceof MethodNotAllowedHttpException) {
                return response()->json([
                    'message' => 'Geçersiz istek yöntemi.'
                ], 405);
            }

            // ⏱️ 419 - Page Expired (CSRF token vs.)
            if ($exception->getCode() === 419) {
                return response()->json([
                    'message' => 'Oturum süresi doldu. Sayfayı yenileyin.'
                ], 419);
            }

            // 🟠 422 - Validation Error
            if ($exception instanceof \Illuminate\Validation\ValidationException) {
                return response()->json([
                    'message' => 'Validasyon hatası oluştu.',
                    'errors'  => $exception->errors(), // { field: [mesajlar] }
                ], 422);
            }

            // ⚡ 429 - Too Many Requests
            if ($exception instanceof TooManyRequestsHttpException) {
                return response()->json([
                    'message' => 'Çok fazla istek gönderdiniz. Lütfen daha sonra tekrar deneyin.'
                ], 429);
            }

            // 💥 500 - Internal Server Error (catch-all)
            return response()->json([
                'message' => 'Beklenmedik bir hata oluştu. Daha sonra tekrar deneyin.',
                'error'   => config('app.debug') ? $exception->getMessage() : null,
            ], 500);
        }

        // Eğer normal web isteği ise, varsayılan davranışı koru
        return parent::render($request, $exception);
    }
}
