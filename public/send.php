<?php
/**
 * Receives the forms of the website and sends each one to our mailbox as an email in our colours.
 * It keeps nothing. It needs a web host with PHP, such as Hostinger. On any other host the website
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

function answer(int $status, bool $success): never
{
    http_response_code($status);
    header('Content-Type: application/json');
    header('Cache-Control: no-store');
    echo json_encode(['success' => $success]);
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

/**
 * @param array<string, string> $fields
 * @param array<string, string> $replies Ready-made replies: label and link. The last is the quiet one if there are more.
 */
function emailHtml(string $form, string $who, string $does, string $replyTo, string $replyLink, array $replies, array $fields, string $when): string
{
    $buttons = '';
    foreach ($replies as $label => $link) {
        $buttons .= button($label, $link, count($replies) === 1 || $label !== array_key_last($replies));
    }
    $boxes = '';
    $rows = '';
    foreach ($fields as $label => $value) {
        $label = (string) $label;
        if (in_array($label, CONTACT, true)) {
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
    $company = isset($fields['Company'])
        ? '<div style="' . FONT . 'font-size:18px;line-height:1.4;font-weight:600;color:' . BODY . '">' . html($fields['Company']) . '</div>'
        : '';

    return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>' . html($form) . '</title></head>'
        . '<body style="margin:0;padding:0;background:' . CANVAS . '">'
        . '<div style="display:none;max-height:0;overflow:hidden">' . html("$who $does.") . '</div>'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="' . CANVAS . '" style="background:' . CANVAS . '"><tr><td align="center" style="padding:24px 12px">'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="max-width:640px;background:#ffffff;border:1px solid ' . LINE . ';border-radius:16px;overflow:hidden">'
        . '<tr><td bgcolor="' . NAVY . '" style="background:' . NAVY . ';padding:18px 32px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>'
        . '<td style="' . FONT . 'font-size:22px;font-weight:700;color:#ffffff">PR<span style="color:' . LILAC . '">i</span>VENT</td>'
        . '<td align="right"><span style="display:inline-block;background:' . BRAND . ';border-radius:999px;padding:6px 14px;' . FONT . 'font-size:14px;font-weight:600;color:#ffffff">' . html($form) . '</span></td>'
        . '</tr></table></td></tr>'
        . '<tr><td style="padding:28px 32px 20px"><div style="' . FONT . 'font-size:26px;line-height:1.25;font-weight:700;color:' . NAVY . ';overflow-wrap:anywhere">' . html($who) . '</div>' . $company
        . ($who === $replyTo ? '' : '<div style="padding-top:4px;' . FONT . 'font-size:16px"><a href="' . html($replyLink) . '" style="color:' . BRAND . '">' . html($replyTo) . '</a></div>')
        . '<div style="height:6px;line-height:6px">&nbsp;</div>' . $buttons . '</td></tr>'
        . $boxes . $rows
        . '<tr><td bgcolor="' . CANVAS . '" style="background:' . CANVAS . ';padding:16px 32px;' . FONT . 'font-size:14px;line-height:1.5;color:' . MUTED . '">'
        . 'Sent from a form on the website, ' . html($when) . '. The normal Reply button in your mail app also goes to the visitor.</td></tr>'
        . '</table></td></tr></table></body></html>';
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

$plain = "$form\n\n";
foreach ($fields as $label => $value) {
    $plain .= "$label: $value\n";
}
$plain .= "\nSent from a form on the website, $when.\n";

$edge = 'privent-' . bin2hex(random_bytes(12));
$part = fn(string $type, string $text) => "--$edge\r\nContent-Type: $type; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($text));
$message = $part('text/plain', $plain) . $part('text/html', emailHtml($form, $who, $does, $replyTo, $replyLink, $replies, $fields, $when)) . "--$edge--\r\n";

$sent = mail(
    MAILBOX,
    headerText($subject),
    $message,
    [
        'From' => 'PRiVENT website <' . MAILBOX . '>',
        'Reply-To' => $replyTo,
        'MIME-Version' => '1.0',
        'Content-Type' => "multipart/alternative; boundary=\"$edge\"",
    ],
    '-f' . MAILBOX,
);
answer($sent ? 200 : 500, $sent);
