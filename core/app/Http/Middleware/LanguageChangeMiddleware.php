<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class LanguageChangeMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $defaultLocale = env('APP_LOCALE', 'en');

        // Get locale from header or fallback to default
        $locale = $request->header('Accept-Language', $defaultLocale);

        // Optional: validate supported locales
        $supportedLocales = ['en', 'sv']; // add more if needed

        if (!in_array($locale, $supportedLocales)) {
            $locale = $defaultLocale;
        }

        // Set Laravel locale
        app()->setLocale($locale);

        return $next($request);
    }
}
