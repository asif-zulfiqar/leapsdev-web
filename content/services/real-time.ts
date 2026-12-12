import type { Service } from "../types";

/* Real-Time Engineering. Voice only: no video work on these pages. */

export const realTime: Service[] = [
  {
    slug: "webrtc",
    group: "real-time",
    name: "WebRTC engineering",
    line: "Real-time audio for browsers and apps.",
    summary:
      "Real-time audio for browsers and mobile apps: WebRTC clients, signaling and the network work that keeps voice clear on bad connections.",
    visual: "packets",
    intro: [
      "WebRTC carries live audio between browsers, apps and servers. Getting it to work in a demo is easy; keeping calls clear across firewalls, mobile networks and weak Wi-Fi is the real job.",
      "We build the clients, signaling and network setup, and tune audio for voice agents, so callers in your app sound as good as on the phone.",
    ],
    layers: ["transport", "audio"],
    capabilities: [
      { title: "Web and mobile clients", body: "Voice calling inside your web and mobile apps." },
      { title: "Signaling", body: "Call setup and session control built for your product." },
      { title: "NAT traversal", body: "STUN and TURN set up so calls connect through firewalls." },
      { title: "Audio quality", body: "Codecs, jitter buffers and echo control tuned for speech." },
      { title: "Agent-ready", body: "Streams connected to voice agents with low delay." },
    ],
    flow: {
      title: "From a tap in your app to a live voice stream.",
      body: "What has to happen before a WebRTC call carries audio.",
      nodes: [
        { label: "App client", detail: "Browser or mobile" },
        { label: "Signaling", detail: "Session set up" },
        { label: "STUN / TURN", detail: "Through firewalls" },
        { label: "Media path", detail: "Encrypted audio" },
        { label: "Agent or peer", detail: "Server or person" },
      ],
    },
    process: [
      { title: "Review the product", body: "Where calls start, who's on them, which networks they cross." },
      { title: "Design the setup", body: "Signaling, servers and TURN placement." },
      { title: "Build clients", body: "Web and mobile calling built into your app." },
      { title: "Test on bad networks", body: "Loss, delay and switching networks simulated." },
      { title: "Launch and watch", body: "Call quality monitored after release." },
    ],
    useCases: [
      { title: "Voice agents in your app", body: "Customers talk to an agent without dialing a number.", photo: "integrations" },
      { title: "Click-to-call support", body: "Web visitors reach your team from the page.", photo: "call-centers" },
      { title: "Patient calls from an app", body: "Clinics take calls inside their own app.", photo: "healthcare" },
      { title: "Banking app calls", body: "Verified customers call from inside the app.", photo: "banking" },
    ],
    faq: [
      { q: "Which audio codecs do you use?", a: "Usually Opus inside WebRTC, with transcoding to phone codecs where calls reach the phone network." },
      { q: "Will calls work behind corporate firewalls?", a: "We set up TURN servers and test from restrictive networks so they do." },
      { q: "Can WebRTC calls reach phone numbers?", a: "Yes, through a SIP gateway or media server that bridges WebRTC and the phone network." },
      { q: "Can you fix an existing WebRTC app?", a: "Yes. We audit it, find the cause of dropped or poor calls and fix it." },
      { q: "Is the audio encrypted?", a: "WebRTC media is encrypted in transit by design. We make sure signaling is secured too." },
      { q: "Can it run on our servers?", a: "Yes. Signaling, TURN and media servers can all be self-hosted." },
    ],
    related: ["livekit", "media-servers", "webrtc-sip-audit"],
    seo: {
      title: "WebRTC engineering | LeapsDev",
      description:
        "Real-time voice for browsers and mobile apps: WebRTC clients, signaling, TURN and audio tuning for clear calls and low-latency voice agents.",
    },
  },
  {
    slug: "livekit",
    group: "real-time",
    name: "LiveKit development",
    line: "LiveKit servers, SIP and scaling for voice and agents.",
    summary:
      "LiveKit set up and run for voice: self-hosted or cloud, connected to your SIP trunks, and scaled for the calls you carry.",
    visual: "packets",
    intro: [
      "LiveKit is an open-source platform for real-time media. It's the layer many voice agents run on: rooms, media routing, SIP and the connection to agent workers.",
      "We deploy and configure LiveKit for your voice workload, connect it to your phone lines, and keep it reliable as call volume grows.",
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
      title: "LiveKit between your callers and your agents.",
      body: "How calls flow through a LiveKit deployment.",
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
      { title: "Self-hosted voice agents", body: "Agents and media on your own servers.", photo: "server-room" },
      { title: "Phone agents at scale", body: "SIP calls routed to agent workers.", photo: "call-centers" },
      { title: "App voice features", body: "Rooms for in-app voice and agent calls.", photo: "integrations" },
      { title: "Regulated deployments", body: "Media kept inside your network.", photo: "on-premises" },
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
    summary:
      "Media servers set up for voice AI: bridging SIP and WebRTC, routing audio to agents, recording calls and mixing advisors in.",
    visual: "packets",
    intro: [
      "A media server sits in the middle of the call. It bridges phone and web audio, sends streams to voice agents, records calls and lets a person join when needed.",
      "We set up and tune open-source media servers such as Asterisk and FreeSWITCH, or the media layer of your current platform, for voice agent workloads.",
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
      title: "The media server in the middle of every call.",
      body: "What the media server connects, routes and records.",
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
      { title: "Agents on existing PBXs", body: "Voice agents added to the phone system you have.", photo: "telephony" },
      { title: "Recorded regulated calls", body: "Recordings stored inside your network.", photo: "banking" },
      { title: "Agent plus advisor calls", body: "A person joins an agent call without a transfer.", photo: "call-centers" },
      { title: "Web-to-phone bridging", body: "App callers reach phone-based teams.", photo: "real-time" },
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
