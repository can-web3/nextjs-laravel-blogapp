<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Models\User;
use Illuminate\Http\Request;

class AuthController extends Controller
{
    public function register(RegisterRequest $request)
    {
        $inputs = $request->only([
            'username',
            'email',
            'password'
        ]);
        $inputs['password'] = bcrypt($inputs['password']);

        User::create($inputs);

        return response()->json([
            'message' => 'Kullanıcı kayıt edildi'
        ], 201);
    }

    public function login(LoginRequest $request)
    {
        $inputs = $request->only('email', 'password');

        if (auth()->attempt($inputs)) {
            $token = auth()->user()->createToken('auth_token')->plainTextToken;

            return response()->json([
                'message' => 'Giriş başarılı',
                'user' => auth()->user(),
                'token' => $token
            ]);
        }

        return response()->json([
            'message' => 'E-posta veya parola hatalı'
        ], 401);
    }
}
