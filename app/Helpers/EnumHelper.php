<?php

namespace App\Helpers;

class EnumHelper
{
    public static function values(string $enumClass): array
    {
        return array_map(fn($case) => $case->value, $enumClass::cases());
    }
}
