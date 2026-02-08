<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Facility extends Model
{
    protected $fillable = ['name', 'status', 'icon', 'color_class', 'order', 'is_active'];

    protected $casts = [
        'is_active' => 'boolean',
    ];
}
