<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class EmergencyContact extends Model
{
    protected $fillable = ['label', 'phone', 'sub_label', 'color_class', 'order'];
}
