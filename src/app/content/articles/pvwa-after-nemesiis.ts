import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'paragraph',
      text: 'NemesIIS is the name given to CVE-2026-142748, a flaw in Microsoft’s ASP.NET that lets an attacker run code on a web server without signing in. PVWA, the web page your administrators use to reach the Vault, runs on that technology.',
    },
    {
      kind: 'paragraph',
      text: 'Patching is the first half of the job. This article is mostly about the second half.',
    },
    { kind: 'heading', text: 'First, make sure it is really fixed' },
    {
      kind: 'paragraph',
      text: 'Microsoft released the fix on 8 December 2026. Two days later it released a second one, for a separate flaw in its web server, IIS. That one is CVE-2026-105519. Microsoft says the second update does not replace the first, so confirm both.',
    },
    {
      kind: 'paragraph',
      text: 'The accepted answer on the vendor’s community forum, dated 15 December, mentions only the first update. If your team worked from that answer, go back and check for the second.',
    },
    {
      kind: 'list',
      items: [
        'Install the December .NET Framework security update on every PVWA server.',
        'Install the 10 December update for IIS.',
        'Restart the whole server. Microsoft says restarting IIS or the application is not enough.',
        'Include the servers people forget: the recovery site, the test environment and any old PVWA that was never switched off.',
        'If you use Privilege Cloud, the same forum answer says the vendor is handling its own web servers and you have nothing to install for them. Your connector servers are still yours to patch.',
      ],
    },
    {
      kind: 'paragraph',
      text: 'One engineer’s write-up, linked below, shows why the list of installed updates can mislead you. In that lab, the update appeared as installed before the restart, while the old file was still in use. It explains how to check the file itself.',
    },
    { kind: 'heading', text: 'Then ask how long you were open' },
    {
      kind: 'paragraph',
      text: 'A patch closes the door. It does not tell you who came in. Microsoft has confirmed attacks, and on 15 December it added details of a worm that spreads from one web server to the next without anybody driving it.',
    },
    {
      kind: 'paragraph',
      text: 'Work out one period: from the day attacks were first reported, around 9 December, to the moment each server restarted with both fixes. Then write down who could reach PVWA in that time. A page open to the internet is the worst case. A page open to the whole company network is not safe either, because a worm only needs one machine inside.',
    },
    { kind: 'heading', text: 'What to look for' },
    {
      kind: 'list',
      items: [
        'The web server process, w3wp.exe, starting programs it has no reason to start.',
        'Scheduled tasks you did not create, running with full system rights.',
        'New exclusions in your antivirus that nobody approved.',
        'New files in the PVWA folder that no release explains.',
        'Strange web addresses in the IIS logs, and in the separate log of refused requests.',
        'Your PVWA server making outbound connections to many other web servers.',
      ],
    },
    {
      kind: 'paragraph',
      text: 'Microsoft’s article has the file names, addresses and searches. Use those rather than a copied list, because Microsoft has already updated them once. Treat a match as a lead, not as proof, and keep the logs before they roll over.',
    },
    { kind: 'heading', text: 'Why PVWA is not just another web server' },
    {
      kind: 'paragraph',
      text: 'Passwords pass through it. Encrypted traffic from the browser ends there, so for a moment the server holds sign-in details and retrieved passwords in readable form. It also keeps its own credentials for talking to the Vault. If an attacker ran code on that server, assume they could see what it saw.',
    },
    { kind: 'heading', text: 'If you find something, change things in this order' },
    {
      kind: 'paragraph',
      text: 'This is the order we would start from. Agree it with your incident team first, because evidence matters and every environment is different.',
    },
    {
      kind: 'list',
      items: [
        'Isolate the server and keep a copy of it. Do not rebuild over the evidence.',
        'Stand up a clean, fully patched PVWA. Do everything below from there, not from the old one.',
        'Reset the PVWA application’s own Vault users and create new credential files.',
        'Change the passwords of Vault administrators, and of everybody who signed in through that server during the period.',
        'Replace the ASP.NET machine keys. Microsoft warns that stolen keys keep working after the patch.',
        'Replace the server’s TLS certificate and key, and any shared secret it holds for your sign-in service.',
        'Rotate every managed password that was shown or copied through that PVWA during the period. Start with domain administrators, then servers, then the rest.',
      ],
    },
    {
      kind: 'paragraph',
      text: 'The Vault’s own audit record tells you which passwords those were. That is a much shorter list than all of them, and a much better answer for your auditor.',
    },
    { kind: 'heading', text: 'If you find nothing' },
    {
      kind: 'paragraph',
      text: 'Write that down too: when you patched, when you restarted, what you searched and who looked. Somebody will ask in the spring.',
    },
  ],
  sources: [
    {
      title: 'Microsoft: guidance on the ASP.NET and IIS vulnerabilities',
      url: 'https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/',
    },
    {
      title: 'Vendor community: CVE-2026-142748 and self-hosted PAM',
      url: 'https://live.paloaltonetworks.com/t5/idira-news/regarding-cve-2026-142748-with-idira-pam-self-hosted/td-p/1433657',
    },
    {
      title: 'Richard Preisinger: patching a PVWA step by step',
      url: 'https://richardpreisinger.com/posts/nemesiis-cyberark-pvwa/',
    },
  ],
  checked: '25 December 2026',
};
