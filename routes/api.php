<?php

use App\Http\Controllers\Api\NewsController;
use App\Http\Controllers\Api\BotNewsController;
use App\Http\Controllers\Api\NewsCategoryController;
use App\Http\Controllers\Api\EventController;
use App\Http\Controllers\Api\GalleryController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\PortalController;
use App\Http\Controllers\Api\FeedbackController;
use App\Http\Controllers\Api\AnnouncementController;
use App\Http\Controllers\Api\FacilityController;
use App\Http\Controllers\Api\EmergencyContactController;
use App\Http\Controllers\Api\HandbookController;
use App\Http\Controllers\Api\SettingController;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Route;
use Illuminate\Validation\ValidationException;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// Auth Routes
Route::post('/login', function (Request $request) {
    $request->validate([
        'email' => 'required|email',
        'password' => 'required',
    ]);

    $user = User::where('email', $request->email)->first();

    if (! $user || ! Hash::check($request->password, $user->password)) {
        throw ValidationException::withMessages([
            'email' => ['Thông tin đăng nhập không chính xác.'],
        ]);
    }

    $token = $user->createToken('admin-token')->plainTextToken;

    return response()->json([
        'token' => $token,
        'user' => $user
    ]);
});

Route::middleware('auth:sanctum')->post('/logout', function (Request $request) {
    $request->user()->currentAccessToken()->delete();
    return response()->json(['message' => 'Logged out']);
});

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// Resources V1
Route::prefix('v1')->group(function () {
    // Bot routes (header-key protected, no Sanctum auth)
    Route::prefix('bot')
        ->middleware('bot.api')
        ->group(function () {
            Route::get('/news', [BotNewsController::class, 'index']);
            Route::post('/news', [BotNewsController::class, 'store']);
            Route::match(['put', 'patch'], '/news/{news}', [BotNewsController::class, 'update']);
            Route::delete('/news/{news}', [BotNewsController::class, 'destroy']);
        });

    // Public routes
    Route::get('/news', [NewsController::class, 'index']);
    Route::get('/news/{slug}', [NewsController::class, 'show']);

    Route::get('/events', [EventController::class, 'index']);
    Route::get('/events/calendar', [EventController::class, 'calendar']);
    Route::get('/events/{slug}', [EventController::class, 'show']);

    Route::get('/galleries', [GalleryController::class, 'index']);
    Route::get('/galleries/{gallery}', [GalleryController::class, 'show']);

    Route::get('/categories', [NewsCategoryController::class, 'index']);
    Route::get('/portal', [PortalController::class, 'index']);
    Route::post('/feedback', [FeedbackController::class, 'store']);

    // Protected routes
    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/dashboard', [DashboardController::class, 'index']);
        Route::get('/news/detail/{news}', [NewsController::class, 'show']);
        Route::apiResource('news', NewsController::class)->except(['index', 'show']);
        Route::post('/news/{news}/publish', [NewsController::class, 'publish']);

        Route::get('/events/detail/{event}', [EventController::class, 'show']);
        Route::apiResource('events', EventController::class)->except(['index', 'show', 'calendar']);

        Route::apiResource('galleries', GalleryController::class)->except(['index', 'show']);
        Route::get('/galleries/detail/{gallery}', [GalleryController::class, 'show']);
        Route::delete('/galleries/images/{image}', [GalleryController::class, 'deleteImage']);

        // Categories: only store, update, destroy require auth (index is public)
        Route::apiResource('categories', NewsCategoryController::class)->except(['index']);
        Route::apiResource('announcements', AnnouncementController::class);
        Route::apiResource('facilities', FacilityController::class);
        Route::apiResource('emergency-contacts', EmergencyContactController::class);
        Route::apiResource('handbooks', HandbookController::class);
        Route::apiResource('feedback', FeedbackController::class)->except(['store']);

        Route::get('/settings', [SettingController::class, 'index']);
        Route::put('/settings', [SettingController::class, 'update']);
        Route::post('/settings/change-password', [SettingController::class, 'changePassword']);
    });
});
