<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EmployeeAssignment extends Model
{
    protected $fillable = ['employee_id', 'responsabilite', 'date_debut', 'date_fin', 'attribue_par'];

    protected $casts = ['date_debut' => 'date', 'date_fin' => 'date'];

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class);
    }

    public function attributeur(): BelongsTo
    {
        return $this->belongsTo(User::class, 'attribue_par');
    }
}
