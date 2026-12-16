<?php

declare(strict_types=1);

// Checks every theme in themes/ and rebuilds its caelrik-<name>.css from theme.json and layer.css.

require __DIR__ . '/../vendor/autoload.php';

use Caelrik\Ui\Theme\Contrast;
use Caelrik\Ui\Theme\Theme;

$failed = false;
foreach (glob(__DIR__ . '/../themes/*', GLOB_ONLYDIR) as $dir) {
    $name = basename($dir);
    $theme = Theme::fromJson((string) file_get_contents("$dir/theme.json"));
    $failures = Contrast::failures($theme);
    if ($failures !== []) {
        $failed = true;
        fwrite(STDERR, "$name: not written, contrast failures:\n");
        foreach ($failures as $failure) {
            fwrite(STDERR, '  ' . $failure . "\n");
        }
        continue;
    }
    $layer = is_file("$dir/layer.css") ? (string) file_get_contents("$dir/layer.css") : '';
    file_put_contents("$dir/caelrik-$name.css", $theme->toCss() . $layer);
    echo "$name: built caelrik-$name.css\n";
}

exit($failed ? 1 : 0);
