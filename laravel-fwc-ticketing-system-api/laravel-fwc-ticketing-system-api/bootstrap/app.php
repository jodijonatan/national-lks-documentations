<?php

use Illuminate\Auth\AuthenticationException;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpFoundation\Exception\BadRequestException;
use Symfony\Component\HttpKernel\Exception\BadRequestHttpException;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        //
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*'),
        ); 

        $exceptions->renderable(function(NotFoundHttpException $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Not found',
            ], 404);
        });

        $exceptions->renderable(function(AuthenticationException $e) {
            if(request()->header('Accept') === 'application/json') {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Authentication required',
                ], 401);
            }
        });

        $exceptions->renderable(function(ValidationException $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Invalid request data',
                'errors' => $e->errors()
            ], 422);
        });

        $exceptions->renderable(function(BadRequestHttpException $e) {
            return response()->json([
                'status' => 'error',
                'message' => $e->getMessage(), 
            ], 400);
        });
    })->create();
