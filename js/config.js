/* Settings for the hosted site. Everything here is public, so never put a secret key in this file.
   The site works with these empty: progress stays in the browser, and typed answers are marked by keywords. */
window.DENDRITE = {
  /* Sign-in and saved progress. Leave this as null: js/backend.js sets it. See docs/BACKEND.md. */
  backend: null,

  /* Set to true once reminder emails are set up. It shows their switch in Settings. See docs/REMINDERS.md. */
  reminders: true,

  /* Count visits, log-in pop-ups and log-ins without cookies or personal data. Needs Web Analytics switched on in Vercel.
     Set to false for no counting. See docs/HOSTING.md. */
  count: true,

  /* Where people can write to you, shown on the privacy page. This file is public, so use an address made for the site. */
  contact: "dendrite.learn@gmail.com",

  /* The short intro video behind the projector screen on the home page. To use your own, replace media/intro.mp4 and the picture
     shown while it loads, media/intro.jpg. captions can be a .vtt file with the subtitles. Leave video empty for no screen.
     tall and tallPoster can name an upright version for phones. Without one, phones show the wide video whole. */
  intro: { video: "media/intro.mp4", poster: "media/intro.jpg", tall: "media/intro-tall.mp4", tallPoster: "media/intro-tall.jpg", captions: "media/intro.vtt" },

  ai: {
    /* The address of your own server function that holds an AI key for the whole site, such as "/api/ai".
       Leave it empty until you have one. See docs/AI.md. */
    siteUrl: "",
    /* Let people use their own AI key. It is kept in their browser and sent only to the provider they choose. */
    ownKeys: true,
    /* small marks flashcards and scenarios, large writes lessons and finds papers */
    models: {
      claude: { small: "claude-haiku-5-5", large: "claude-sonnet-5-6" },
      openai: { small: "gpt-6-luna", large: "gpt-6.2-sol" },
      gemini: { small: "gemini-3.8-flash", large: "gemini-3.8-flash" }
    }
  }
};
