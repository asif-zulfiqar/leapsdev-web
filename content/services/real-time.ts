import type { Service } from "../types";

/* Real-Time Engineering. Voice only: no video work on these pages. */

export const realTime: Service[] = [
  {
    slug: "webrtc",
    group: "real-time",
    name: "WebRTC engineering",
    line: "Real-time audio between browsers, apps and agents.",
    summary: "You get real-time audio that connects browsers, apps and voice agents, and holds up on bad networks.",
    visual: "packets",
    intro: [
      "WebRTC carries live audio between browsers, mobile apps and your voice agents. When it's wrong, calls lag, echo or drop.",
      "We design, build and tune the media path, from the client to the server, so conversations feel natural.",
    ],
    layers: ["transport", "audio"],
    capabilities: [
      { title: "Low-latency media", body: "Audio paths designed so replies arrive while the conversation still feels live." },
      { title: "Bad-network resilience", body: "Tuned for packet loss, jitter and switching between networks." },
      { title: "NAT and firewall traversal", body: "TURN and STUN set up so calls connect from locked-down networks." },
      { title: "Browser and mobile clients", body: "Web, iOS and Android clients built to the same standard." },
      { title: "Agent-ready audio", body: "Clean, steady audio for speech-to-text, with echo and noise handled." },
    ],
    flow: {
      title: "From a browser tab to your agent. And back, without the lag.",
      body: "You can follow the media path of a live call and see what we tune at each hop.",
      nodes: [
        { label: "Browser or app", detail: "Mic captured, encoded" },
        { label: "TURN / STUN", detail: "Through NAT and firewalls" },
        { label: "Media server", detail: "Routes and mixes audio" },
        { label: "Voice agent", detail: "Hears and replies" },
        { label: "Back to caller", detail: "Speech played, no echo" },
      ],
    },
    process: [
      { title: "Map the path", body: "Clients, networks and servers, with where audio is lost or delayed today." },
      { title: "Design the topology", body: "Peer, media server or hybrid, chosen for your calls." },
      { title: "Build the clients", body: "Web and mobile clients with sound defaults for real networks." },
      { title: "Test on bad networks", body: "Packet loss, jitter and network changes, simulated before launch." },
      { title: "Launch and monitor", body: "Call quality watched in production and tuned from it." },
    ],
    useCases: [
      { title: "Talk to an agent on your site", body: "A call button in the browser that reaches your voice agent." },
      { title: "In-app voice", body: "Voice agents inside your iOS and Android apps." },
      { title: "Agent-to-person calls", body: "Browser calls that hand over to an advisor on the phone network." },
      { title: "Fixing a shaky product", body: "Lag, echo and drops traced and removed from an existing app." },
    ],
    faq: [
      { q: "Can you fix our existing WebRTC app?", a: "Yes. We audit the media path, find the cause and fix it." },
      { q: "Do you build mobile clients?", a: "Yes. Web, iOS and Android clients, built to the same standard." },
      { q: "Which codecs do you use?", a: "Opus for most voice calls, chosen with your network and devices in mind." },
      { q: "Can browser calls reach a phone number?", a: "Yes. We bridge WebRTC to SIP, so calls can reach the phone network." },
      { q: "Can it run on our servers?", a: "Yes. Media servers and TURN can run in your cloud or on-premises." },
      { q: "How soon can we start?", a: "It starts with a free discovery call. Most projects start within 48 hours of it." },
    ],
    related: ["livekit", "media-servers", "webrtc-sip-audit"],
    titles: {
      intro: "The layer callers feel first. Lag, echo and drops live here.",
      capabilities: "Real-time audio, done properly. On real networks.",
      process: "Measure the path, then fix it. Tested on bad networks.",
      useCases: "Where WebRTC carries the call. In browsers and apps.",
    },
    seo: {
      title: "WebRTC engineering for voice AI | LeapsDev",
      description:
        "WebRTC engineering for voice agents: low-latency media, NAT traversal, browser and mobile clients, tuned for packet loss and jitter.",
    },
  },
  {
    slug: "livekit",
    group: "real-time",
    name: "LiveKit development",
    line: "LiveKit servers, SIP and scaling for voice and agents.",
    summary: "You get LiveKit set up and run for voice, connected to your SIP trunks and scaled to your calls.",
    visual: "packets",
    intro: [
      "LiveKit is an open-source platform for real-time media. Many voice agents run on it: rooms, media routing, SIP and agent workers.",
      "We deploy and configure LiveKit for your voice workload and connect your phone lines. Then we keep it reliable as volume grows.",
    ],
    layers: ["transport", "telephony"],
    capabilities: [
      { title: "Self-hosted or cloud", body: "LiveKit on your infrastructure, or set up on LiveKit Cloud." },
      { title: "SIP connectivity", body: "Inbound and outbound calls through your trunks." },
      { title: "Scaling", body: "Media servers and agent workers that grow with demand." },
      { title: "Monitoring", body: "Room, track and call health visible to your team." },
      { title: "Upgrades", body: "Versions kept current without breaking calls." },
    ],
    flow: {
      title: "LiveKit in the middle. Callers on one side, agents on the other.",
      body: "You can follow how calls flow through a LiveKit deployment.",
      nodes: [
        { label: "SIP trunk", detail: "Phone calls in and out" },
        { label: "LiveKit SIP", detail: "Calls become rooms" },
        { label: "Media server", detail: "Routes audio tracks" },
        { label: "Agent workers", detail: "Join rooms to talk" },
        { label: "Monitoring", detail: "Health and quality" },
      ],
    },
    process: [
      { title: "Size the workload", body: "Expected calls, regions and agent load." },
      { title: "Choose hosting", body: "Self-hosted, LiveKit Cloud or a mix." },
      { title: "Deploy", body: "Servers, SIP and networking configured." },
      { title: "Load test", body: "Concurrency and audio quality tested before launch." },
      { title: "Operate", body: "Monitoring, upgrades and scaling after launch." },
    ],
    useCases: [
      { title: "Self-hosted voice agents", body: "Agents and media on your own servers." },
      { title: "Phone agents at scale", body: "SIP calls routed to agent workers." },
      { title: "App voice features", body: "Rooms for in-app voice and agent calls." },
      { title: "Regulated deployments", body: "Media kept inside your network." },
    ],
    faq: [
      { q: "Should we self-host LiveKit or use LiveKit Cloud?", a: "It depends on your data rules, volume and team. We'll compare both for your case." },
      { q: "Do you build the agents too?", a: "Yes, see LiveKit Agents development. This service covers the infrastructure underneath." },
      { q: "Can LiveKit take regular phone calls?", a: "Yes. LiveKit SIP connects rooms to your SIP trunks for inbound and outbound calls." },
      { q: "Can you take over an existing deployment?", a: "Yes. We review it, fix what's needed and run it from there if you want." },
      { q: "How do you test capacity?", a: "With load tests that place many concurrent calls and measure audio quality." },
      { q: "Can it run on-premises?", a: "Yes. LiveKit is open source and can be self-hosted." },
    ],
    related: ["livekit-agents-development", "webrtc", "sip-trunking"],
    seo: {
      title: "LiveKit development | LeapsDev",
      description:
        "LiveKit deployed and run for voice: self-hosted or cloud, connected to your SIP trunks, load tested and scaled with your call volume.",
    },
  },
  {
    slug: "media-servers",
    group: "real-time",
    name: "Media servers",
    line: "Media servers that route, bridge and record calls.",
    summary: "You get media servers set up for voice AI: bridging SIP and WebRTC, routing audio, recording calls.",
    visual: "packets",
    intro: [
      "A media server sits in the middle of the call. It bridges phone and web audio, feeds agents, records calls and lets a person join.",
      "We set up and tune open-source media servers such as Asterisk and FreeSWITCH. We also tune the media layer of your current platform.",
    ],
    layers: ["transport", "audio", "telephony"],
    capabilities: [
      { title: "SIP and WebRTC bridging", body: "Phone and browser callers on the same call." },
      { title: "Audio to agents", body: "Live streams sent to voice agents and back." },
      { title: "Recording", body: "Calls recorded and stored where you decide." },
      { title: "Conferencing", body: "Advisors join or take over agent calls." },
      { title: "High availability", body: "Failover so a server fault doesn't drop calls." },
    ],
    flow: {
      title: "The media server in the middle. Every stream through it.",
      body: "You can see what the media server connects, routes and records.",
      nodes: [
        { label: "Phone or web", detail: "SIP and WebRTC in" },
        { label: "Media server", detail: "Bridges and routes" },
        { label: "Voice agent", detail: "Live audio stream" },
        { label: "Advisor", detail: "Joins when needed" },
        { label: "Recording", detail: "Stored on your terms" },
      ],
    },
    process: [
      { title: "Map call paths", body: "Who joins calls, from where, and what's recorded." },
      { title: "Pick the server", body: "Asterisk, FreeSWITCH or your platform's media layer." },
      { title: "Configure", body: "Dial plans, codecs, bridges and recording." },
      { title: "Test failover", body: "Server faults simulated during live test calls." },
      { title: "Hand over or run", body: "Documentation for your team, or we operate it." },
    ],
    useCases: [
      { title: "Agents on existing PBXs", body: "Voice agents added to the phone system you have." },
      { title: "Recorded regulated calls", body: "Recordings stored inside your network." },
      { title: "Agent plus advisor calls", body: "A person joins an agent call without a transfer." },
      { title: "Web-to-phone bridging", body: "App callers reach phone-based teams." },
    ],
    faq: [
      { q: "Do you work with Asterisk and FreeSWITCH?", a: "Yes. Both are common in contact centers, and we configure them for voice agent traffic." },
      { q: "Can you connect a voice agent to our existing PBX?", a: "Usually, yes, through SIP or the PBX's media streaming features." },
      { q: "Where are recordings stored?", a: "Where you decide: your servers, your cloud storage, or ours." },
      { q: "Can an advisor listen in on an agent call?", a: "Yes. Monitoring, whisper and barge-in can be set up on the media server." },
      { q: "What happens if a media server fails?", a: "With a high-availability setup, calls move to a standby server. We test this before launch." },
      { q: "Can you move us from one media server to another?", a: "Yes. We move dial plans and call flows across and test every route before the switch." },
    ],
    related: ["webrtc", "sip-trunking", "noise-cancellation"],
    seo: {
      title: "Media servers for voice AI | LeapsDev",
      description:
        "Asterisk, FreeSWITCH and media servers set up for voice agents: SIP and WebRTC bridging, audio streaming, recording and advisor barge-in.",
    },
  },
];
