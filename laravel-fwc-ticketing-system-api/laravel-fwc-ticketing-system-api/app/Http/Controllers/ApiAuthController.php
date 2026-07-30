<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ApiAuthController extends Controller
{
    public function register(Request $request) {
        $validated = $request->validate([
            'name' => 'required|string',
            'email' => 'required|string|unique:users,email',
            'password' => 'required|string|min:3',
        ]);

        $user = User::create($validated);
        $user->token = $user->createToken('api')->plainTextToken;

        return response()->json([
            'status' => 'success',
            'message' => 'Registration successfully',
            'data' => [
                'user' => $user,
            ],
        ], 201);
    }

    public function login(Request $request) {
        $validated = $request->validate([
            'email' => 'required',
            'password' => 'required',
        ]);

        if(Auth::attempt($validated)) {
            $user = User::where('email', $validated['email'])->first();
            $user->token = $user->createToken('api')->plainTextToken;

            return response()->json([
                'status' => 'success',
                'message' => 'Logged in successfully',
                'data' => [
                    'user' => $user,
                ],
            ]);
        }

        return response()->json([
            'status' => 'error',
            'message' => 'Email or password incorrect',
        ], 401);
    }

    public function logout() {
        Auth::user()->tokens()->delete();
        return response()->json([
            'status' => 'success',
            'message' => 'Logout successfully'
        ]);
    }
}
