<?php

namespace App\Helpers;

class LanguageTranslateHelper
{
    public static function translate($text, $sourceLang = 'en', $targetLang = null)
    {
        $targetLang = $targetLang ?: app()->getLocale();
        $translator = new \Stichoza\GoogleTranslate\GoogleTranslate();
        $translator->setSource($sourceLang);
        $translator->setTarget($targetLang);

        return $translator->translate($text);
    }
}