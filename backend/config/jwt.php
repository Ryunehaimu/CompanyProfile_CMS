<?php

return [
    'secret' => env('JWT_SECRET', env('APP_KEY')),
    'ttl' => env('JWT_TTL', 1440), // 24 hours in minutes
    'algo' => 'HS256',
];
