<?php
/**
 * Lead handler for the САВТОСЕРВІС site.
 * Enable by setting SITE.formEndpoint = 'api/lead.php' in src/data.mjs (and rebuilding),
 * then fill in at least one delivery channel below. Requires PHP 7.4+.
 */
declare(strict_types=1);

const TELEGRAM_BOT_TOKEN = '';      // e.g. 123456:ABC... (from @BotFather)
const TELEGRAM_CHAT_ID   = '';      // chat or group id that receives leads
const MAIL_TO            = '';      // e.g. office@savtoservice.kiev.ua
const MAIL_FROM          = 'no-reply@savtoservice.kiev.ua';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'method']);
    exit;
}

$raw  = file_get_contents('php://input', false, null, 0, 8192) ?: '';
$data = json_decode($raw, true);
if (!is_array($data)) { $data = $_POST; }

$clean = static function ($v, int $max = 200): string {
    $v = is_string($v) ? $v : '';
    $v = trim(strip_tags($v));
    $v = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $v) ?? '';
    return mb_substr($v, 0, $max);
};

if ($clean($data['website'] ?? '') !== '') { echo json_encode(['ok' => true]); exit; } // honeypot

$name    = $clean($data['name'] ?? '', 80);
$phone   = preg_replace('/[^\d+]/', '', $clean($data['phone'] ?? '', 20)) ?? '';
$service = $clean($data['service'] ?? '', 120);
$car     = $clean($data['car'] ?? '', 120);
$page    = $clean($data['page'] ?? '', 200);

if (mb_strlen($name) < 2 || !preg_match('/^\+380\d{9}$/', $phone)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'validation']);
    exit;
}

$text = "Нова заявка з сайту САВТОСЕРВІС\n"
      . "Ім'я: {$name}\nТелефон: {$phone}\n"
      . ($service !== '' ? "Послуга: {$service}\n" : '')
      . ($car !== '' ? "Авто: {$car}\n" : '')
      . ($page !== '' ? "Сторінка: {$page}\n" : '')
      . 'Час: ' . date('d.m.Y H:i');

$sent = false;

if (TELEGRAM_BOT_TOKEN !== '' && TELEGRAM_CHAT_ID !== '') {
    $ctx = stream_context_create(['http' => [
        'method'  => 'POST',
        'header'  => "Content-Type: application/x-www-form-urlencoded\r\n",
        'content' => http_build_query(['chat_id' => TELEGRAM_CHAT_ID, 'text' => $text]),
        'timeout' => 8,
    ]]);
    $res  = @file_get_contents('https://api.telegram.org/bot' . TELEGRAM_BOT_TOKEN . '/sendMessage', false, $ctx);
    $sent = $res !== false || $sent;
}

if (MAIL_TO !== '') {
    $headers = 'From: ' . MAIL_FROM . "\r\nContent-Type: text/plain; charset=utf-8";
    $sent = @mail(MAIL_TO, '=?UTF-8?B?' . base64_encode('Заявка з сайту: ' . $name) . '?=', $text, $headers) || $sent;
}

if (!$sent) {
    http_response_code(503);
    echo json_encode(['ok' => false, 'error' => 'delivery']);
    exit;
}

echo json_encode(['ok' => true]);
