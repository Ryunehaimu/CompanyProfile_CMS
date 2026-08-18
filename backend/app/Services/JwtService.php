<?php

namespace App\Services;

use App\Models\User;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Exception;

class JwtService
{
    /**
     * Get the JWT secret key.
     *
     * @return string
     */
    protected function getSecret(): string
    {
        return config('jwt.secret') ?? env('JWT_SECRET', env('APP_KEY', 'default-jwt-secret-key-32-chars-long!'));
    }

    /**
     * Get token time to live in minutes.
     *
     * @return int
     */
    public function getTtlMinutes(): int
    {
        return (int) (config('jwt.ttl') ?? env('JWT_TTL', 1440)); // Default 24 hours
    }

    /**
     * Generate a new JWT token for a given user.
     *
     * @param User $user
     * @param int|null $ttlMinutes
     * @return string
     */
    public function generateToken(User $user, ?int $ttlMinutes = null): string
    {
        $issuedAt = time();
        $ttl = $ttlMinutes ?? $this->getTtlMinutes();
        $expire = $issuedAt + ($ttl * 60);

        $payload = [
            'iss' => config('app.url', 'http://localhost:8000'),
            'sub' => (string) $user->id,
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'iat' => $issuedAt,
            'exp' => $expire,
        ];

        return JWT::encode($payload, $this->getSecret(), 'HS256');
    }

    /**
     * Decode and validate a JWT token string.
     *
     * @param string $token
     * @return object
     * @throws Exception
     */
    public function validateToken(string $token): object
    {
        return JWT::decode($token, new Key($this->getSecret(), 'HS256'));
    }

    /**
     * Extract user from token payload.
     *
     * @param string $token
     * @return User|null
     */
    public function getUserFromToken(string $token): ?User
    {
        try {
            $payload = $this->validateToken($token);
            if (!empty($payload->sub)) {
                return User::find($payload->sub);
            }
        } catch (Exception $e) {
            return null;
        }

        return null;
    }
}
