const DEONIKA_AVATAR_SVG =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
      <defs>
        <linearGradient id="appleBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1d1d1f"/>
          <stop offset="100%" stop-color="#0071e3"/>
        </linearGradient>
      </defs>
      <rect width="80" height="80" rx="22" fill="url(#appleBg)"/>
      <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="30" font-weight="600" fill="#ffffff">D</text>
    </svg>`
  );

export const BOTPRESS_IDS = {
  botId: 'b180514a-3530-4ce0-9c09-dda5a8085aa9',
  clientId: '07d87ac4-34d1-4ff7-835a-9e9ce86bce3f',
};

const APPLE_WEBCHAT_STYLESHEET = `
:host, .bpReset {
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", Inter, "Helvetica Neue", Helvetica, Arial, sans-serif !important;
  -webkit-font-smoothing: antialiased;
}
.bpFabContainer {
  box-shadow: 0 10px 28px rgba(0, 113, 227, 0.28), 0 2px 8px rgba(0, 0, 0, 0.14) !important;
  border: 1px solid rgba(255, 255, 255, 0.22) !important;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease !important;
}
.bpFabContainer:hover {
  transform: scale(1.04) !important;
}
.bpContainer {
  box-shadow: 0 24px 64px -12px rgba(0, 0, 0, 0.24), 0 0 0 1px rgba(128, 128, 134, 0.18) !important;
}
.bpHeaderContainer {
  backdrop-filter: blur(28px) saturate(180%) !important;
  -webkit-backdrop-filter: blur(28px) saturate(180%) !important;
}
`;

export function getBotpressConfiguration(darkMode) {
  return {
    version: 'v2',
    composerPlaceholder: 'Ask DEONIKA about Deepak...',
    botName: 'DEONIKA',
    botAvatar: DEONIKA_AVATAR_SVG,
    botDescription:
      'DEONIKA — Deepak Kumawat’s portfolio assistant. Explore his AI systems, full-stack web projects, education at JECRC University, and technical stack.',
    website: {
      title: 'er-deepak-kmt.vercel.app',
      link: 'https://er-deepak-kmt.vercel.app/',
    },
    email: {
      title: 'deepak650k@gmail.com',
      link: 'deepak650k@gmail.com',
    },
    phone: {},
    termsOfService: {},
    privacyPolicy: {},
    color: '#0071e3',
    themeMode: darkMode ? 'dark' : 'light',
    variant: 'solid',
    headerVariant: 'glass',
    radius: 2,
    fontFamily: 'Inter',
    additionalStylesheet: APPLE_WEBCHAT_STYLESHEET,
    feedbackEnabled: true,
    allowFileUpload: true,
    soundEnabled: false,
    conversationHistory: true,
    homePageEnabled: true,
    welcomeHeading: "Hello, I'm DEONIKA.",
    welcomeSubtitle:
      "Ask about Deepak's engineering work, ChronoTriage AI, technical stack, or background.",
    mainCardEnabled: false,
    mainCardTitle: 'Ask a question',
    mainCardSubtitle: 'Portfolio AI Assistant',
    conversationStartersEnabled: true,
    conversationStarters: [
      {
        id: 'who_is_deepak',
        text: 'Who is Deepak Kumawat? Tell me about his education, background, and career goals.',
        title: 'Who is Deepak?',
        description: 'Background & JECRC University',
        icon: 'user',
        enabled: true,
      },
      {
        id: 'what_is_deepak_interested_in',
        text: "What are Deepak's technical interests, and which technologies does he explore?",
        title: 'Core capabilities',
        description: 'AI, Python, React & web systems',
        icon: 'search',
        enabled: true,
      },
      {
        id: 'what_projects_are_on_the_portfolio',
        text: "Explain Deepak's portfolio projects, including ChronoTriage AI, the Conversational AI Chatbot Assistant, Portfolio Platform, Generative AI Assistant Web Application, and Student Productivity System.",
        title: 'Explore case studies',
        description: 'ChronoTriage AI & engineering work',
        icon: 'package',
        enabled: true,
      },
      {
        id: 'what_skills_has_deepak_listed',
        text: "List Deepak's technical skills from his resume, grouped into programming languages, frameworks, AI technologies, and developer tools.",
        title: 'Technical stack',
        description: 'Languages, frameworks & AI',
        icon: 'settings',
        enabled: true,
      },
      {
        id: 'how_can_i_contact_deepak',
        text: 'How can I contact Deepak? Share the email address and professional profile links listed in his resume.',
        enabled: true,
        title: 'Contact Deepak',
        icon: 'mail',
        description: 'Email, LinkedIn & GitHub',
      },
    ],
    conversationStartersDisplayStyle: 'cards',
    citationsEnabled: true,
  };
}
