<?php
/**
 * Receives the forms of the website and sends each one to our mailbox as an email in our colours.
 * The visitor gets a copy. It keeps no answers, only a count of the copies sent today. It needs a web host with PHP, such as Hostinger. On any other host the website
 * notices that nothing was sent, and offers the visitor a ready-made email instead.
 *
 * Expects { subject, replyTo, fields: { label: answer } } from src/app/core/enquiry.ts.
 */
declare(strict_types=1);

const MAILBOX = 'info@privent.co.uk';

/** What each form is called in the email, by the subject the website sends. */
const FORMS = [
    'Assessment request' => ['Assessment request', 'wants an assessment'],
    'Video call request' => ['Video call', 'would like a video call'],
    'Health check result' => ['Health check', 'sent a health check'],
    'A question for your experts' => ['Question for the experts', 'has a question'],
    'New articles by email' => ['New subscriber', 'wants new articles by email'],
];

/** What the visitor reads above the copy of their request. Subscribers get no copy. We promise no time. */
const COPIES = [
    'Assessment request' => ['Your assessment request', 'We have your request. A specialist will contact you to arrange a call.'],
    'Video call' => ['Your video call request', 'We have your request. Nothing is booked yet. We check our calendar and reply by email, to confirm a time or to suggest another.'],
    'Health check' => ['Your health check', 'We have your health check. An engineer will read it and get back to you.'],
    'Question for the experts' => ['Your question', 'We have your question, and will answer it by email.'],
];

/**
 * Anyone can type the address of someone else, so copies are limited. The web host limits emails too,
 * and the ones to us must always have room. The count is outside the folder that the web can read.
 */
const COPIES_A_DAY = 40;
const COPIES_TO_ONE_A_DAY = 6;
const COPY_COUNT = __DIR__ . '/../privent-copies-today.json';

/** Web addresses, email addresses and phone numbers. Text with these is not copied, so nobody can advertise with it. */
const CONTACT_DETAILS = '~://|www\.|@|[\p{L}\d-]\.\p{L}{2,}|\d(?:[\s().-]*\d){8}~iu';

/** Times suggested for a video call. Each gets a button that accepts it. */
const TIMES = ['First choice', 'Second choice', 'Third choice'];

/** Shown in the heading and the buttons, so not again among the answers. */
const CONTACT = ['Name', 'Company', 'Email', 'Please send new articles to', ...TIMES];

/** Written by the visitor, or long. Shown in a box of their own above the short answers. */
const LONG = ['To discuss', 'Message', 'Question', 'Result'];

/* The same colours as src/styles/theme.css. Email apps need them written out. */
const NAVY = '#18235d';
const BRAND = '#3456e3';
const LILAC = '#b9c6fa';
const CANVAS = '#eef1f7';
const TINT = '#ebf0fe';
const LINE = '#dfe4ee';
const BODY = '#1c2440';
const MUTED = '#565e78';
const FONT = "font-family:Figtree,'Segoe UI',Helvetica,Arial,sans-serif;";

function answer(int $status, bool $success, bool $copy = false): never
{
    http_response_code($status);
    header('Content-Type: application/json');
    header('Cache-Control: no-store');
    echo json_encode(['success' => $success, 'copy' => $copy]);
    exit();
}

/** Text without control characters, on one line unless told otherwise. */
function clean(mixed $value, int $longest, bool $lines = false): string
{
    $text = is_string($value) ? str_replace("\r\n", "\n", $value) : '';
    $text = preg_replace($lines ? '/[^\P{C}\n]/u' : '/\p{C}+/u', $lines ? '' : ' ', $text) ?? '';
    preg_match('/^.{0,' . $longest . '}/us', trim($text), $start);
    return $start[0] ?? '';
}

function html(string $text): string
{
    return nl2br(htmlspecialchars($text, ENT_QUOTES | ENT_HTML5, 'UTF-8'), false);
}

/** A header may only hold plain letters, so names with accents are encoded in short pieces. */
function headerText(string $text): string
{
    if (preg_match('/^[\x20-\x7e]*$/', $text)) {
        return $text;
    }
    preg_match_all('/.{1,10}/us', $text, $pieces);
    return implode("\r\n ", array_map(fn($p) => '=?UTF-8?B?' . base64_encode($p) . '?=', $pieces[0]));
}

/** A link that opens a reply to the visitor, already written. */
function replyLink(string $to, string $subject, string $text): string
{
    return 'mailto:' . str_replace('%40', '@', rawurlencode($to)) . '?subject=' . rawurlencode($subject) . '&body=' . rawurlencode(str_replace("\n", "\r\n", $text));
}

/** A filled button, or a quieter one with only an outline. */
function button(string $label, string $link, bool $filled = true): string
{
    [$back, $ink] = $filled ? [BRAND, '#ffffff'] : ['#ffffff', BRAND];
    return '<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:12px"><tr><td bgcolor="' . $back . '" style="background:' . $back . ';border:2px solid ' . BRAND . ';border-radius:10px">'
        . '<a href="' . html($link) . '" style="display:inline-block;padding:11px 24px;' . FONT . 'font-size:16px;line-height:1.4;font-weight:600;color:' . $ink . ';text-decoration:none">' . html($label) . '</a>'
        . '</td></tr></table>';
}

/** Long answers in a box each, and then the short ones as a list. */
function answersHtml(array $fields, array $leaveOut): string
{
    $boxes = '';
    $rows = '';
    foreach ($fields as $label => $value) {
        $label = (string) $label;
        if (in_array($label, $leaveOut, true)) {
            continue;
        }
        [$name, $text] = [html($label), html($value)];
        if (in_array($label, LONG, true)) {
            $boxes .= '<tr><td style="padding:0 32px 20px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>'
                . '<td bgcolor="' . TINT . '" style="background:' . TINT . ';border-left:4px solid ' . BRAND . ';border-radius:8px;padding:16px 20px;' . FONT . 'font-size:16px;line-height:1.55;color:' . BODY . '">'
                . '<strong style="display:block;padding-bottom:4px;font-size:14px;color:' . BRAND . '">' . $name . '</strong>' . $text . '</td></tr></table></td></tr>';
        } else {
            $rows .= '<tr><td valign="top" width="40%" style="border-top:1px solid ' . LINE . ';padding:12px 16px 12px 0;' . FONT . 'font-size:15px;line-height:1.45;color:' . MUTED . '">' . $name . '</td>'
                . '<td valign="top" style="border-top:1px solid ' . LINE . ';padding:12px 0;' . FONT . 'font-size:16px;line-height:1.45;font-weight:600;color:' . NAVY . '">' . $text . '</td></tr>';
        }
    }
    if ($rows) {
        $rows = '<tr><td style="padding:0 32px 20px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">' . $rows . '</table></td></tr>';
    }
    return $boxes . $rows;
}

/** The email around its content: our name and the form at the top, and a note at the end. */
function emailHtml(string $form, string $preview, string $heading, string $below, string $answers, string $note): string
{
    return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>' . html($form) . '</title></head>'
        . '<body style="margin:0;padding:0;background:' . CANVAS . '">'
        . '<div style="display:none;max-height:0;overflow:hidden">' . html($preview) . '</div>'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="' . CANVAS . '" style="background:' . CANVAS . '"><tr><td align="center" style="padding:24px 12px">'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="max-width:640px;background:#ffffff;border:1px solid ' . LINE . ';border-radius:16px;overflow:hidden">'
        . '<tr><td bgcolor="' . NAVY . '" style="background:' . NAVY . ';padding:18px 32px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>'
        . '<td style="' . FONT . 'font-size:22px;font-weight:700;color:#ffffff">PR<span style="color:' . LILAC . '">i</span>VENT</td>'
        . '<td align="right"><span style="display:inline-block;background:' . BRAND . ';border-radius:999px;padding:6px 14px;' . FONT . 'font-size:14px;font-weight:600;color:#ffffff">' . html($form) . '</span></td>'
        . '</tr></table></td></tr>'
        . '<tr><td style="padding:28px 32px 20px"><div style="' . FONT . 'font-size:26px;line-height:1.25;font-weight:700;color:' . NAVY . ';overflow-wrap:anywhere">' . html($heading) . '</div>' . $below . '</td></tr>'
        . $answers
        . '<tr><td bgcolor="' . CANVAS . '" style="background:' . CANVAS . ';padding:16px 32px;' . FONT . 'font-size:14px;line-height:1.5;color:' . MUTED . '">' . html($note) . '</td></tr>'
        . '</table></td></tr></table></body></html>';
}

/** @param array<string, string> $fields */
function plainText(string $start, array $fields, string $end): string
{
    foreach ($fields as $label => $value) {
        $start .= "$label: $value\n";
    }
    return "$start\n$end\n";
}

/** @param array<string, string> $headers */
function send(string $to, string $from, string $replyTo, string $subject, string $plain, string $html, array $headers = []): bool
{
    $edge = 'privent-' . bin2hex(random_bytes(12));
    $part = fn(string $type, string $text) => "--$edge\r\nContent-Type: $type; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($text));
    return mail(
        $to,
        headerText($subject),
        $part('text/plain', $plain) . $part('text/html', $html) . "--$edge--\r\n",
        [
            'From' => "$from <" . MAILBOX . '>',
            'Reply-To' => $replyTo,
            'MIME-Version' => '1.0',
            'Content-Type' => "multipart/alternative; boundary=\"$edge\"",
            ...$headers,
        ],
        '-f' . MAILBOX,
    );
}

/** Counts a copy, unless there were enough today. Without a count there are no copies. */
function mayCopy(string $to): bool
{
    $file = @fopen(COPY_COUNT, 'c+');
    if (!$file || !flock($file, LOCK_EX)) {
        return false;
    }
    $today = gmdate('Y-m-d');
    $count = json_decode(stream_get_contents($file) ?: '', true);
    if (!is_array($count) || ($count['day'] ?? '') !== $today) {
        $count = ['day' => $today, 'salt' => bin2hex(random_bytes(16)), 'all' => 0, 'each' => []];
    }
    // The address itself is not kept.
    $key = hash_hmac('sha256', strtolower($to), $count['salt']);
    $before = $count['each'][$key] ?? 0;
    if ($count['all'] >= COPIES_A_DAY || $before >= COPIES_TO_ONE_A_DAY) {
        return false;
    }
    $count['all']++;
    $count['each'][$key] = $before + 1;
    return rewind($file) && ftruncate($file, 0) && fwrite($file, json_encode($count)) !== false && fflush($file);
}

/** @param array<string, string> $fields */
function sendCopy(string $form, string $to, array $fields, string $when): bool
{
    if (!isset(COPIES[$form]) || !mayCopy($to)) {
        return false;
    }
    [$title, $next] = COPIES[$form];
    $safe = fn(string $text) => !preg_match(CONTACT_DETAILS, $text);
    $answers = [];
    foreach ($fields as $label => $value) {
        $label = (string) $label;
        if ($label !== 'Email' && $safe($label)) {
            $answers[$label] = $safe($value) ? clean($value, 8000, true) : '(We have this answer. Copies leave out links, email addresses and phone numbers.)';
        }
    }
    $first = strtok($fields['Name'] ?? '', ' ') ?: '';
    $heading = preg_match("/^[\p{L}\p{M}'’-]{1,20}$/u", $first) ? "Thank you, $first" : 'Thank you';
    $note = "This is a copy of what was sent from a form on privent.co.uk on $when, London, UK time. If you did not send it, you can ignore this email. To add something, reply to this email.";
    $below = '<div style="padding-top:8px;' . FONT . 'font-size:16px;line-height:1.55;color:' . BODY . '">' . html($next) . '</div>';
    return send(
        $to,
        'PRiVENT',
        MAILBOX,
        "$title to PRiVENT",
        plainText("$heading.\n\n$next\n\n", $answers, $note),
        emailHtml($form, $next, $heading, $below, answersHtml($answers, []), $note),
        ['Auto-Submitted' => 'auto-replied', 'X-Auto-Response-Suppress' => 'All'],
    );
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    answer(405, false);
}
// Only our own pages may use this. A form on another website has another origin.
$origin = parse_url($_SERVER['HTTP_ORIGIN'] ?? '');
$from = ($origin['host'] ?? '') . (isset($origin['port']) ? ":{$origin['port']}" : '');
if (!$from || $from !== ($_SERVER['HTTP_HOST'] ?? '')) {
    answer(403, false);
}

$body = file_get_contents('php://input', false, null, 0, 65536) ?: '';
$enquiry = json_decode($body, true);
$known = is_array($enquiry) && is_string($enquiry['subject'] ?? null) ? FORMS[$enquiry['subject']] ?? null : null;
$replyTo = is_array($enquiry) ? filter_var($enquiry['replyTo'] ?? '', FILTER_VALIDATE_EMAIL) : false;
$given = is_array($enquiry) ? $enquiry['fields'] ?? null : null;
if (!$known || !$replyTo || !is_array($given) || count($given) > 30) {
    answer(400, false);
}

$fields = [];
foreach ($given as $label => $value) {
    $text = clean($value, 20000, true);
    if ($text !== '') {
        $fields[clean((string) $label, 80)] = $text;
    }
}

[$form, $does] = $known;
$who = clean($fields['Name'] ?? '', 60) ?: $replyTo;
$company = clean($fields['Company'] ?? '', 60);
$subject = "$form: " . ($form === 'Question for the experts' ? clean($fields['Question'] ?? '', 70) : $who . ($company ? ", $company" : ''));
$greeting = isset($fields['Name']) ? 'Hello ' . strtok($who, ' ') . ',' : 'Hello,';
$replyLink = replyLink($replyTo, 'Re: Your message to PRiVENT', "$greeting\n\nThank you for writing to us.\n\n");
$replies = ['Reply' . (isset($fields['Name']) ? ' to ' . strtok($who, ' ') : '') => $replyLink];
if ($form === 'Video call') {
    $about = 'Re: Your video call with PRiVENT';
    $thanks = "$greeting\n\nThank you for asking for a video call. ";
    $app = clean($fields['Video app'] ?? '', 40);
    $replies = [];
    foreach (array_intersect_key($fields, array_flip(TIMES)) as $time) {
        $time = clean($time, 200);
        $replies["Yes to $time"] = replyLink($replyTo, $about, "{$thanks}This time works for us:\n\n$time\n\nJoin here ($app): [PASTE THE MEETING LINK]\n\n");
    }
    $replies['Suggest another time'] = replyLink($replyTo, $about, "{$thanks}We are not available at the times you suggested. Would one of these work for you? All times are London, UK time.\n\n- [ADD A TIME]\n- [ADD A TIME]\n\n");
}
$when = (new DateTime('now', new DateTimeZone('Europe/London')))->format('j F Y, H:i');

$buttons = '';
foreach ($replies as $label => $link) {
    $buttons .= button($label, $link, count($replies) === 1 || $label !== array_key_last($replies));
}
$below = (isset($fields['Company']) ? '<div style="' . FONT . 'font-size:18px;line-height:1.4;font-weight:600;color:' . BODY . '">' . html($fields['Company']) . '</div>' : '')
    . ($who === $replyTo ? '' : '<div style="padding-top:4px;' . FONT . 'font-size:16px"><a href="' . html($replyLink) . '" style="color:' . BRAND . '">' . html($replyTo) . '</a></div>')
    . '<div style="height:6px;line-height:6px">&nbsp;</div>' . $buttons;
$sent = send(
    MAILBOX,
    'PRiVENT website',
    $replyTo,
    $subject,
    plainText("$form\n\n", $fields, "Sent from a form on the website, $when."),
    emailHtml($form, "$who $does.", $who, $below, answersHtml($fields, CONTACT), "Sent from a form on the website, $when. The normal Reply button in your mail app also goes to the visitor."),
);
// Ours goes first. The visitor hears about a copy only when there is one.
answer($sent ? 200 : 500, $sent, $sent && sendCopy($form, $replyTo, $fields, $when));
