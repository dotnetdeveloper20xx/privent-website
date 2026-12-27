import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'answer',
      text: '“Outbound only” is about who starts the conversation, not about who may speak. The connector calls the cloud. Once the line is open and encrypted, both sides use it.',
    },
    {
      kind: 'paragraph',
      text: 'Think of a phone call. You ring the bank, and the bank never rings you. During the call, you both talk. Your phone number does not have to be public for that.',
    },
    { kind: 'heading', text: 'Step by step' },
    {
      kind: 'diagram',
      caption: 'One connection, started from your side',
      boxes: [
        { name: 'Connector', text: 'In your network' },
        { name: 'Idira cloud', text: 'Shows its certificate' },
      ],
      arrows: [{ text: '1. calls on 443' }],
    },
    {
      kind: 'diagram',
      caption: 'The same connection, after it is open',
      boxes: [
        { name: 'Connector', text: 'Does the work' },
        { name: 'Idira cloud', text: 'Sends the work' },
      ],
      arrows: [{ text: '2. jobs and results', both: true }],
    },
    {
      kind: 'steps',
      items: [
        {
          title: 'The connector opens a connection to a name it knows',
          text: 'Your firewall sees normal outbound traffic to an allowed name.',
        },
        {
          title: 'The two sides agree on encryption',
          text: 'The connector checks that the certificate really belongs to the service.',
        },
        {
          title: 'The connector proves who it is',
          text: 'It got its own identity when it was installed.',
        },
        {
          title: 'The line stays open',
          text: 'The cloud can now send a job down it at any moment, such as “open a session” or “change this password”.',
        },
        {
          title: 'The connector does the job inside your network',
          text: 'Then it sends the result back on the same line.',
        },
      ],
    },
    { kind: 'heading', text: 'Why your firewall allows the answer' },
    {
      kind: 'paragraph',
      text: 'A firewall remembers each connection that starts inside. When packets come back on that connection, it lets them through, because they belong to a call that you made. It is the same rule that lets a web page reach your laptop. A new connection from outside belongs to nothing, so it is refused.',
    },
    { kind: 'heading', text: 'What the security team will ask' },
    {
      kind: 'table',
      caption: 'Short answers for the firewall meeting',
      head: ['Question', 'Answer'],
      rows: [
        ['Which inbound ports do we open from the internet?', 'None'],
        [
          'Can the cloud reach any server it wants?',
          'Only through the connector, and only where your internal rules let the connector go',
        ],
        ['Can somebody call the connector from the internet?', 'No. It needs no public address'],
        ['Is the traffic encrypted?', 'Yes. The SIA documents ask for TLS 1.2 or later'],
        [
          'What if we cut the line?',
          'New jobs stop. Your servers carry on, but nobody reaches them this way',
        ],
      ],
    },
    { kind: 'heading', text: 'What to allow' },
    {
      kind: 'table',
      caption: 'Outbound from the connector servers',
      head: ['Port', 'For'],
      rows: [
        ['443', 'The platform, Connector Management, the identity service and SIA'],
        ['80', 'The Identity Connector, listed beside 443 in the vendor’s page'],
        ['1858', 'PSM and CPM to the vault in the cloud'],
      ],
    },
    {
      kind: 'paragraph',
      text: 'Allow by name, such as the vendor’s own domain for the platform. The vendor recommends this over fixed addresses, because addresses change. Take the list for your region from the vendor’s page and not from an old ticket.',
    },
    { kind: 'heading', text: 'The part people forget' },
    {
      kind: 'paragraph',
      text: 'Outbound only describes the side towards the cloud. Inside your network the connector still needs to reach each target: 3389 for Windows, 22 for Linux, and so on. Most “the cloud is down” calls end at one of those internal rules.',
    },
    { kind: 'heading', text: 'Where it goes wrong' },
    {
      kind: 'list',
      items: [
        'A proxy that opens the encryption to look inside. The connector sees a certificate it does not trust and hangs up. Ask for an exception for these names.',
        'A firewall that closes quiet connections. The line drops, the connector calls again, and the logs fill up.',
        'A wrong clock. If the time on the server is off, certificates and tokens fail. Check it first, because it takes ten seconds.',
        'A name that resolves inside but not on that server. Test from the connector itself, never from your laptop.',
      ],
    },
  ],
  sources: [
    {
      title: 'Outbound traffic for the platform',
      url: 'https://docs.cyberark.com/setup/latest/en/ispss-deployment/deployment/deploy-outbound_traffic/',
    },
    {
      title: 'Outbound traffic with fixed addresses',
      url: 'https://docs.cyberark.com/setup/latest/en/ispss-deployment/deployment/deploy-outbound-traffic-static/',
    },
    {
      title: 'Network requirements for SIA',
      url: 'https://docs.cyberark.com/setup/latest/en/ispss-deployment/introduction/dpa_network-requirements/',
    },
  ],
};
