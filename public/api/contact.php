<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    $data = $_POST;
}

// Honeypot anti-spam trap
if (!empty($data['_gotcha'])) {
    http_response_code(200);
    echo json_encode(['success' => true, 'message' => 'Message sent']);
    exit;
}

$cleanLine = static function (string $val): string {
    return trim(str_replace(["\r", "\n", "\0"], ' ', $val));
};

$name = $cleanLine((string)($data['name'] ?? ''));
$email = $cleanLine((string)($data['email'] ?? ''));
$subject = $cleanLine((string)($data['subject'] ?? 'General Inquiry'));
$message = trim((string)($data['message'] ?? ''));

if ($name === '' || $email === '' || $message === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please fill in all required fields.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please provide a valid email address.']);
    exit;
}

if (mb_strlen($message) > 5000) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Message is too long.']);
    exit;
}

$to = 'contact@healthyfoodawareness.com, ajnjworks@gmail.com';
$mailSubject = '[Healthy Food Awareness] ' . mb_substr($subject, 0, 140);
$body = "New contact form submission from HealthyFoodAwareness.com\n"
    . "--------------------------------------------------------\n"
    . "Name: {$name}\n"
    . "Email: {$email}\n"
    . "Subject: {$subject}\n"
    . "Date (UTC): " . gmdate('Y-m-d H:i:s') . "\n\n"
    . "Message:\n{$message}\n";

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Healthy Food Awareness <noreply@healthyfoodawareness.com>',
    "Reply-To: {$name} <{$email}>",
    'X-Mailer: PHP/' . phpversion(),
];

$sent = @mail($to, $mailSubject, $body, implode("\r\n", $headers), '-fnoreply@healthyfoodawareness.com');
if (!$sent) {
    // Fallback without -f envelope flag in case host restricts sendmail_from overrides
    $sent = @mail($to, $mailSubject, $body, implode("\r\n", $headers));
}

if ($sent) {
    http_response_code(200);
    echo json_encode(['success' => true, 'message' => 'Message sent successfully']);
} else {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Server mail delivery failed. Please email contact@healthyfoodawareness.com directly.',
    ]);
}
