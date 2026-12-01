<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    $members = config('guild.members', []);

    return view('welcome', [
        'members' => $members,
    ]);
});