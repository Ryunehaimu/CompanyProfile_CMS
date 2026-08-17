<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    /**
     * Handle admin login, invalidate any prior tokens, and return a fresh Sanctum token.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function login(Request $request): JsonResponse
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Credentials do not match our records.'
            ], 401);
        }

        // Revoke any existing active tokens for a clean single active session
        $user->tokens()->delete();

        // Generate fresh Sanctum Token valid for 10 minutes
        $token = $user->createToken('admin-token', ['*'], now()->addMinutes(10))->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Login successful.',
            'token' => $token,
            'session_lifetime_minutes' => 10,
            'expires_at' => now()->addMinutes(10)->toIso8601String(),
            'user' => [
                'name' => $user->name,
                'email' => $user->email,
            ]
        ]);
    }

    /**
     * Handle logging out and explicitly destroying the Sanctum token in DB.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function logout(Request $request): JsonResponse
    {
        if ($request->user()) {
            $request->user()->currentAccessToken()?->delete();
        }

        return response()->json([
            'success' => true,
            'message' => 'Logged out successfully. Session destroyed in database.'
        ]);
    }

    /**
     * Extend admin session by revoking the old token and issuing a fresh 10-minute token.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function extendSession(Request $request): JsonResponse
    {
        $user = $request->user();

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthenticated or session already expired.'
            ], 401);
        }

        // Delete current token
        $user->currentAccessToken()?->delete();

        // Issue fresh 10-minute token
        $newToken = $user->createToken('admin-token', ['*'], now()->addMinutes(10))->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Session extended for another 10 minutes.',
            'token' => $newToken,
            'session_lifetime_minutes' => 10,
            'expires_at' => now()->addMinutes(10)->toIso8601String(),
            'user' => [
                'name' => $user->name,
                'email' => $user->email,
            ]
        ]);
    }
}
