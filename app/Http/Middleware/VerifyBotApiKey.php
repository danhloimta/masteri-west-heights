<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class VerifyBotApiKey
{
    public function handle(Request $request, Closure $next): Response
    {
        $configuredKey = config('services.bot.api_key');

        // If no key is configured, deny all bot access for safety
        if (empty($configuredKey)) {
            return response()->json(['message' => 'Bot key not configured'], 401);
        }

        $headerKey = $request->header('X-BOT-KEY') ?? $request->header('X-Bot-Key');

        if (!$headerKey || !hash_equals((string) $configuredKey, (string) $headerKey)) {
            return response()->json(['message' => 'Invalid bot key'], 401);
        }

        return $next($request);
    }
}

