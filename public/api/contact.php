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

$toPrimary = 'contact@healthyfoodawareness.com';
$toCopy = 'ajnjworks@gmail.com';
$fromAddress = 'contact@healthyfoodawareness.com';
$fromHeader = "Healthy Awareness <{$fromAddress}>";

$encodeHeaderText = static function (string $value): string {
    return '=?UTF-8?B?' . base64_encode($value) . '?=';
};

$sendMail = static function (
    string $recipient,
    string $mailSubject,
    string $mailBody,
    string $replyTo,
    array $extraHeaders = []
) use ($fromAddress, $fromHeader, $encodeHeaderText): bool {
    $headers = array_merge([
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: 8bit',
        "From: {$fromHeader}",
        "Reply-To: {$replyTo}",
        'X-Mailer: PHP/' . phpversion(),
    ], $extraHeaders);

    $encodedSubject = $encodeHeaderText($mailSubject);
    $headerString = implode("\r\n", $headers);

    $delivered = @mail($recipient, $encodedSubject, $mailBody, $headerString, "-f{$fromAddress}");
    if (!$delivered) {
        // Fallback without -f envelope flag in case host restricts sendmail_from overrides
        $delivered = @mail($recipient, $encodedSubject, $mailBody, $headerString);
    }
    return $delivered;
};

$adminSubject = '[Healthy Food Awareness] ' . mb_substr($subject, 0, 140);
$adminBody = "New contact form submission from HealthyFoodAwareness.com\n"
    . "--------------------------------------------------------\n"
    . "Name: {$name}\n"
    . "Email: {$email}\n"
    . "Subject: {$subject}\n"
    . "Date (UTC): " . gmdate('Y-m-d H:i:s') . "\n\n"
    . "Message:\n{$message}\n";

$safeReplyName = str_replace(['"', '<', '>'], '', $name);
$replyToVisitor = $safeReplyName !== '' ? $encodeHeaderText($safeReplyName) . " <{$email}>" : $email;

// Send separate copies so each mailbox gets independent delivery on shared hosting
$sentPrimary = $sendMail($toPrimary, $adminSubject, $adminBody, $replyToVisitor);
$sentCopy = $sendMail($toCopy, $adminSubject, $adminBody, $replyToVisitor);

if ($sentPrimary || $sentCopy) {
    // Detect language from Referer path (/es/, /hi/, /ta/) for plain-text auto-reply
    $refererPath = (string)parse_url((string)($_SERVER['HTTP_REFERER'] ?? ''), PHP_URL_PATH);
    $locale = 'en';
    if (preg_match('#^/(es|hi|ta)(?:/|$)#', $refererPath, $matches)) {
        $locale = $matches[1];
    }

    $safeDisplayName = mb_substr($name, 0, 80);
    $safeDisplaySubject = mb_substr($subject, 0, 120);

    $replyTemplates = [
        'en' => [
            'subject' => 'We received your message - Healthy Awareness',
            'body' => "Hi {$safeDisplayName},\n\n"
                . "Thank you for contacting Healthy Awareness (https://healthyfoodawareness.com).\n"
                . "We have received your message regarding \"{$safeDisplaySubject}\" and our team will reply within 24-48 business hours.\n\n"
                . "If you need to add anything, please reply directly to {$fromAddress}.\n\n"
                . "Warm regards,\n"
                . "Healthy Awareness Team\n"
                . "https://healthyfoodawareness.com\n",
        ],
        'es' => [
            'subject' => 'Recibimos tu mensaje - Healthy Awareness',
            'body' => "Hola {$safeDisplayName},\n\n"
                . "Gracias por comunicarte con Healthy Awareness (https://healthyfoodawareness.com/es).\n"
                . "Hemos recibido tu mensaje sobre \"{$safeDisplaySubject}\" y nuestro equipo te responderá en un plazo de 24 a 48 horas hábiles.\n\n"
                . "Si deseas agregar algún detalle, responde directamente a {$fromAddress}.\n\n"
                . "Un cordial saludo,\n"
                . "Equipo de Healthy Awareness\n"
                . "https://healthyfoodawareness.com/es\n",
        ],
        'hi' => [
            'subject' => 'हमें आपका संदेश प्राप्त हो गया है - Healthy Awareness',
            'body' => "नमस्ते {$safeDisplayName},\n\n"
                . "Healthy Awareness (https://healthyfoodawareness.com/hi) से संपर्क करने के लिए धन्यवाद।\n"
                . "हमें \"{$safeDisplaySubject}\" विषय पर आपका संदेश मिल गया है और हमारी टीम 24-48 कार्य घंटों के भीतर उत्तर देगी।\n\n"
                . "यदि आप कुछ और जोड़ना चाहते हैं, तो कृपया सीधे {$fromAddress} पर उत्तर दें।\n\n"
                . "सादर,\n"
                . "Healthy Awareness टीम\n"
                . "https://healthyfoodawareness.com/hi\n",
        ],
        'ta' => [
            'subject' => 'உங்கள் செய்தி எங்களுக்குக் கிடைத்தது - Healthy Awareness',
            'body' => "வணக்கம் {$safeDisplayName},\n\n"
                . "Healthy Awareness (https://healthyfoodawareness.com/ta) தளத்தைத் தொடர்பு கொண்டமைக்கு நன்றி.\n"
                . "\"{$safeDisplaySubject}\" குறித்த உங்கள் செய்தி எங்களுக்குக் கிடைத்துள்ளது. எங்கள் குழு 24-48 பணி நேரங்களுக்குள் பதிலளிக்கும்.\n\n"
                . "கூடுதல் விவரங்களைப் பகிர விரும்பினால் {$fromAddress} என்ற முகவரிக்கு நேரடியாகப் பதிலளிக்கவும்.\n\n"
                . "நன்றி,\n"
                . "Healthy Awareness குழு\n"
                . "https://healthyfoodawareness.com/ta\n",
        ],
    ];

    // Skip sending auto-reply back to contact@ itself to prevent self-reply loops
    if (strcasecmp($email, $toPrimary) !== 0) {
        $tpl = $replyTemplates[$locale] ?? $replyTemplates['en'];
        $sendMail($email, $tpl['subject'], $tpl['body'], $fromHeader, [
            'Auto-Submitted: auto-replied',
            'Precedence: auto_reply',
        ]);
    }

    http_response_code(200);
    echo json_encode(['success' => true, 'message' => 'Message sent successfully']);
} else {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Server mail delivery failed. Please email contact@healthyfoodawareness.com directly.',
    ]);
}
