<?php

namespace App\Http\Middleware;

use App\Services\JwtService;
use Closure;
use Exception;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class JwtAuthenticate
{
    protected JwtService $jwtService;

    public function __construct(JwtService $jwtService)
    {
        $this->jwtService = $jwtService;
    }

    /**
     * Handle an incoming request.
     *
     * @param Request $request
     * @param Closure $next
     * @return Response
     */
    public function handle(Request $request, Closure $next): Response
    {
        $token = $request->bearerToken();

        if (!$token) {
            return response()->json([
                'success' => false,
                'message' => 'Authorization bearer token not provided.'
            ], 401);
        }

        try {
            $user = $this->jwtService->getUserFromToken($token);

            if (!$user) {
                return response()->json([
                    'success' => false,
                    'message' => 'User associated with token not found or token has expired.'
                ], 401);
            }

            // Set user on request and auth manager
            $request->setUserResolver(function () use ($user) {
                return $user;
            });

            if (auth()->guard()->hasUser()) {
                auth()->setUser($user);
            }
        } catch (Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Token is invalid or expired: ' . $e->getMessage()
            ], 401);
        }

        return $next($request);
    }
}
