import type { InferencePage } from "./types";

/* LeapsDev Inference page (docs/PRODUCT-DESIGN.md, "developer"). Coming soon: future tense.
   The API isn't public, so the code samples, endpoint paths, package names and streamed events are
   illustrative and labelled as such. The catalog lists generic model types per layer, never vendors. */

export const inferencePage: InferencePage = {
  codeNote: "Illustrative code. The API isn't public yet, and names may change.",
  hero: {
    label:
      "Illustrative request that opens one session for speech-to-text, a language model and text-to-speech, with the events it streams back: speech detected, partial and final transcript, the model's reply and synthesized audio.",
    tabsLabel: "Request language",
    tabs: [
      {
        id: "curl",
        label: "cURL",
        code: [
          "curl $LEAPSDEV_URL/v1/sessions \\",
          '  -H "Authorization: Bearer $LEAPSDEV_KEY" \\',
          "  -d '{",
          '    "stt": "streaming",',
          '    "llm": "open-weight",',
          '    "tts": "stock-voice",',
          '    "failover": true,',
          '    "stream": true',
          "  }'",
        ],
      },
      {
        id: "python",
        label: "Python",
        code: [
          "from leapsdev import Inference",
          "",
          'client = Inference(api_key=os.environ["LEAPSDEV_KEY"])',
          "session = client.sessions.create(",
          '    stt="streaming", llm="open-weight", tts="stock-voice",',
          "    failover=True,",
          ")",
          "for event in session.stream(audio):",
          "    print(event.type, event.data)",
        ],
      },
      {
        id: "typescript",
        label: "TypeScript",
        code: [
          'import { Inference } from "@leapsdev/inference";',
          "",
          "const client = new Inference({ apiKey: process.env.LEAPSDEV_KEY });",
          "const session = await client.sessions.create({",
          '  stt: "streaming", llm: "open-weight", tts: "stock-voice",',
          "  failover: true,",
          "});",
          "for await (const event of session.stream(audio)) {",
          "  console.log(event.type, event.data);",
          "}",
        ],
      },
    ],
    response: {
      title: "Response",
      live: "streaming",
      done: "turn complete",
      events: [
        '{ "type": "session.ready", "layers": 6 }',
        '{ "type": "vad.speech_start" }',
        '{ "type": "stt.partial", "text": "I need to move my" }',
        '{ "type": "stt.final", "text": "I need to move my appointment." }',
        '{ "type": "llm.delta", "text": "Sure. Which day" }',
        '{ "type": "llm.done", "text": "Sure. Which day works better?" }',
        '{ "type": "tts.audio", "format": "pcm16", "chunk": 1 }',
        '{ "type": "turn.done" }',
      ],
    },
  },

  pipeline: {
    eyebrow: "one call",
    title: "One call. Six layers behind it.",
    lede: "You'll send audio to one endpoint. Every layer of the voice turn runs behind it, in order.",
    label: "Diagram: your app calls one API, which runs six layers in order: WebRTC, voice detection, noise cancellation, speech-to-text, the language model and text-to-speech.",
    app: "Your app",
    api: "One API, one key",
    layers: [
      { name: "WebRTC", body: "Audio in and out of a browser or a phone line." },
      { name: "Voice detection", body: "Hears when the caller starts and stops talking." },
      { name: "Noise cancellation", body: "Takes out background noise and echo." },
      { name: "Speech-to-text", body: "Streams words while the caller is still speaking." },
      { name: "LLM", body: "Works out what to say next." },
      { name: "Text-to-speech", body: "Speaks the reply back in the voice you pick." },
    ],
  },

  catalog: {
    eyebrow: "model catalog",
    title: "Pick a model per layer. Switch it with a setting.",
    lede: "You'll choose what runs at each layer, then change it later without rewriting your app.",
    layerLabel: "Layer",
    layerAll: "All layers",
    streamingOnly: "Streaming only",
    deployLabel: "Runs on",
    deployAll: "Anywhere",
    deployOptions: ["Cloud", "On-prem"],
    columns: ["Layer", "Model type", "Streaming", "Runs on"],
    rows: [
      { layer: "Speech-to-text", type: "Streaming model", streaming: true, deploy: ["Cloud", "On-prem"] },
      { layer: "Speech-to-text", type: "Batch model", streaming: false, deploy: ["Cloud", "On-prem"] },
      { layer: "Speech-to-text", type: "Model tuned to your audio", streaming: true, deploy: ["Cloud", "On-prem"] },
      { layer: "LLM", type: "Hosted model", streaming: true, deploy: ["Cloud"] },
      { layer: "LLM", type: "Open-weight model", streaming: true, deploy: ["Cloud", "On-prem"] },
      { layer: "Text-to-speech", type: "Stock voice", streaming: true, deploy: ["Cloud", "On-prem"] },
      { layer: "Text-to-speech", type: "Custom voice", streaming: true, deploy: ["Cloud", "On-prem"] },
      { layer: "Voice detection", type: "Turn detection", streaming: true, deploy: ["Cloud", "On-prem"] },
      { layer: "Voice detection", type: "Barge-in", streaming: true, deploy: ["Cloud", "On-prem"] },
      { layer: "Noise cancellation", type: "Background noise", streaming: true, deploy: ["Cloud", "On-prem"] },
      { layer: "Noise cancellation", type: "Echo", streaming: true, deploy: ["Cloud", "On-prem"] },
      { layer: "WebRTC", type: "Rooms", streaming: true, deploy: ["Cloud", "On-prem"] },
      { layer: "WebRTC", type: "SIP bridge", streaming: true, deploy: ["Cloud", "On-prem"] },
    ],
    yes: "Yes",
    no: "No",
    count: "{n} model types",
    empty: "No model type matches these filters. Clear one to see more.",
    note: "Planned catalog, listed by model type. Providers will be named when it opens.",
  },

  routing: {
    eyebrow: "routing and failover",
    title: "A provider goes down. Your calls don't.",
    lede: "You'll set a primary and a backup for each layer. When the primary fails, traffic moves on its own.",
    label: "Sample failover: requests go to the primary speech-to-text model, the primary stops answering, and the router moves traffic to the backup. An event log lists each step.",
    layer: "Speech-to-text",
    request: "Request",
    router: "Router",
    primary: "Primary",
    backup: "Backup",
    down: "Down",
    serving: "Serving",
    standby: "Standby",
    logTitle: "Events (sample)",
    log: [
      { phase: 0, time: "12:04:07", text: "stt → primary", tone: "ok" },
      { phase: 1, time: "12:04:09", text: "primary not answering", tone: "warn" },
      { phase: 1, time: "12:04:09", text: "health check failed, marked down", tone: "warn" },
      { phase: 2, time: "12:04:09", text: "stt → backup", tone: "info" },
      { phase: 2, time: "12:04:10", text: "call continues on backup", tone: "ok" },
    ],
    replay: "Replay",
    points: [
      { title: "Failover per layer", body: "A primary and a backup for speech, language and voice, each set on its own." },
      { title: "Routing by language", body: "Send each language to the model that handles it best." },
    ],
  },

  keys: {
    title: "Bring your own keys, or use ours.",
    lede: "Either way it's the same API. Only the session settings change.",
    or: "or",
    options: [
      {
        title: "Your keys",
        body: "Use your own provider accounts, contracts and rates. We run the calls on them.",
        code: ['"stt": {', '  "model": "streaming",', '  "key": "$YOUR_STT_KEY"', "}"],
      },
      {
        title: "Our keys",
        body: "One key from us covers every layer. Nothing else to sign up for.",
        code: ['"stt": {', '  "model": "streaming",', '  "key": "managed"', "}"],
      },
    ],
  },

  sdks: {
    eyebrow: "sdks",
    title: "Connect from wherever you build.",
    lede: "You'll reach the same API from your backend, a web page or a phone line.",
    items: [
      {
        title: "REST API",
        body: "Set up models, keys and routing.",
        code: ["POST /v1/routes", '{ "layer": "stt",', '  "primary": "model-a", "backup": "model-b" }'],
      },
      {
        title: "Streaming over WebSocket",
        body: "Audio in and speech out, in real time.",
        code: ['ws = connect("/v1/stream?session=s_42")', "ws.send(audio_chunk)", 'ws.on("tts.audio", play)'],
      },
      {
        title: "Browser SDK",
        body: "WebRTC calls from a web page.",
        code: ['const call = await inference.call({ room: "support" })', "call.mic.start()", 'call.on("transcript", render)'],
      },
      {
        title: "SIP",
        body: "Phone calls straight into the pipeline.",
        code: ["trunk:   your SIP trunk", "session: support-line", "layers:  stt, llm, tts"],
      },
    ],
    guidesLabel: "Guides at launch for",
    guides: ["LiveKit", "Pipecat"],
  },

  deploy: {
    title: "Our cloud or your servers.",
    lede: "The same API runs in both places, so code you write for one works on the other.",
    items: [
      { title: "Cloud", body: "We run it. You call it with a key." },
      {
        title: "On-premises",
        body: "The same API on your own servers, for calls that can't leave the building.",
        link: { label: "See LeapsDev On-Prem", href: "/products/on-prem" },
      },
    ],
  },

  faq: { title: "Developer questions.", lede: "Need one pipeline now? Our voice pipeline service builds it on the providers you choose." },
  waitlist: { title: "Get an API key when it opens.", lede: "Tell us what you're building. We'll email you when early access opens." },
};
