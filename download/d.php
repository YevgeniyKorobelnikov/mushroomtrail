<?php
// Счётчик скачиваний Windows-версии: сайт дёргает этот адрес при клике на кнопку «Windows».
// Пишет строку в stat.log рядом со скриптом: дата, IP, реферер, браузер (через табуляцию).
$clean = function ($s) { return str_replace(["\t", "\r", "\n"], ' ', (string)$s); };
$line = implode("\t", [
    date('Y-m-d H:i:s'),
    $clean($_SERVER['REMOTE_ADDR'] ?? '-'),
    $clean($_SERVER['HTTP_REFERER'] ?? '-'),
    $clean($_SERVER['HTTP_USER_AGENT'] ?? '-'),
]) . "\n";
file_put_contents(__DIR__ . '/stat.log', $line, FILE_APPEND | LOCK_EX);

header('Cache-Control: no-store');
http_response_code(204);
