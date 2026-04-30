<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\PageVisit;

class TrackingController extends Controller
{
    public function track(Request $request)
    {
        PageVisit::create([
            'page'       => $request->page ?? '/',
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return response()->json(['status' => 'ok']);
    }
}