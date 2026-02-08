<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Handbook extends Model
{
    protected $fillable = ['title', 'description', 'content', 'icon', 'external_link', 'order', 'is_active'];

    protected $casts = [
        'is_active' => 'boolean',
    ];
}
