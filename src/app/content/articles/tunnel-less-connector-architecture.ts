import { ArticleBody } from '.';

export const BODY: ArticleBody = {
  blocks: [
    {
      kind: 'answer',
      text: 'The Secure Tunnel client is going away. New deployments no longer get it. Each component now talks to its own cloud service directly, over ordinary outbound connections. People call that “tunnel-less”.',
    },
    {
      kind: 'paragraph',
      text: 'The word is useful, but it is not in the vendor’s documents. If you search for it there, you will find nothing. Search for “Secure Tunnel” instead.',
    },
    { kind: 'heading', text: 'What the tunnel was for' },
    {
      kind: 'paragraph',
      text: 'Many people think that everything went through the tunnel. It did not. Sessions, password changes and the vault never needed it. Secure Tunnel had two jobs.',
    },
    {
      kind: 'list',
      items: [
        'Sending audit events from the cloud to the SIEM in your network.',
        'Remote access for suppliers, in its older form.',
      ],
    },
    { kind: 'heading', text: 'Before and after' },
    {
      kind: 'diagram',
      caption: 'Before: one client carried those jobs',
      boxes: [
        { name: 'Idira cloud', text: 'Audit events' },
        { name: 'Secure Tunnel client', text: 'On a connector server' },
        { name: 'Your SIEM', text: 'In your network' },
      ],
      arrows: [{ text: 'through' }, { text: 'syslog' }],
    },
    {
      kind: 'diagram',
      caption: 'Now: the events are fetched from a service',
      boxes: [
        { name: 'Audit service', text: 'In the cloud' },
        { name: 'Your SIEM', text: 'Through its integration' },
      ],
      arrows: [{ text: 'fetches' }],
    },
    {
      kind: 'paragraph',
      text: 'The vendor’s page says that Secure Tunnel is not supported for new deployments on the shared platform since 30 June 2026. The Audit service now provides the integrations. There is an exception for syslog, and the way to it is through technical support.',
    },
    { kind: 'heading', text: 'What the connector side looks like today' },
    {
      kind: 'table',
      caption: 'Who talks to what',
      head: ['Program on your side', 'Talks to', 'How'],
      rows: [
        [
          'Connector Management agent',
          'Connector Management',
          '443, and a message service for its instructions',
        ],
        ['PSM and CPM', 'The vault in the cloud', '1858'],
        ['Identity Connector', 'The identity service', '443'],
        ['SIA connector', 'The SIA service', '443'],
      ],
    },
    {
      kind: 'paragraph',
      text: 'Four programs, four conversations, all started from your side. No single client carries them all. When one stops, the others go on.',
    },
    { kind: 'heading', text: 'What to check in your own platform' },
    {
      kind: 'steps',
      items: [
        {
          title: 'Are you still using Secure Tunnel?',
          text: 'Look for its service on the connector servers, and for the servers in the portal.',
        },
        {
          title: 'What goes through it?',
          text: 'Usually SIEM events. Sometimes a supplier connection that nobody remembers.',
        },
        {
          title: 'Can your SIEM fetch events itself?',
          text: 'Look for an Audit service integration for your product. Test it beside the old road before you switch.',
        },
        {
          title: 'Is it in your alerts?',
          text: 'If the SIEM goes quiet, somebody should notice the same day.',
        },
        {
          title: 'Do your firewall rules match?',
          text: 'Allow the vendor’s names, not a list of fixed addresses. The vendor recommends rules by name.',
        },
      ],
    },
    { kind: 'heading', text: 'Common mistakes' },
    {
      kind: 'list',
      items: [
        'Designing a new platform from an old diagram that still shows the tunnel.',
        'Removing the client before the SIEM has a new source. You lose the evidence for those days.',
        'Letting a proxy open and inspect the traffic. The SIA connector does not accept it, and the message service for the agent has to be left out of the inspection.',
        'Explaining it to the security team as “no tunnel, so no encryption”. The connections are encrypted. Only the extra client is gone.',
      ],
    },
  ],
  sources: [
    {
      title: 'Secure Tunnel in Privilege Cloud',
      url: 'https://docs.cyberark.com/setup/latest/en/ispss-deployment/privilege%20cloud/privcloud-deploy-st/',
    },
    {
      title: 'Outbound traffic for the platform',
      url: 'https://docs.cyberark.com/setup/latest/en/ispss-deployment/deployment/deploy-outbound_traffic/',
    },
    {
      title: 'Privilege Cloud architecture in detail',
      url: 'https://docs.cyberark.com/setup/latest/en/privilege-cloud/privilege%20cloud/privcloud-detailed-architecture/',
    },
  ],
};
