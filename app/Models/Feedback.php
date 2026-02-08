<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Feedback extends Model
{
    protected $fillable = ['name', 'apartment_number', 'content', 'status', 'is_read'];

    protected $casts = [
        'is_read' => 'boolean',
    ];
}
