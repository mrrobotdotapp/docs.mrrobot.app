import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import lunaria from "@lunariajs/starlight";
import matomo from "astro-matomo";
import starlightCoolerCredit from "starlight-cooler-credit";
import starlightLlmsTxt from "starlight-llms-txt";
import sitemap from "@astrojs/sitemap";

const locales = {
  root: {
    label: "Français",
    lang: "fr",
  },
  en: {
    label: "English",
    lang: "en",
  },
};
// Pages réellement traduites en anglais : toutes les autres URL `/en/*` sont des
// copies de repli du contenu français (même titre, même description) et ne
// doivent ni être indexées ni figurer dans le sitemap.
const translatedEnglishPages = ["/en/", "/en/introduction/", "/en/whoismrrobotapp/"];

// https://astro.build/config
export default defineConfig({
  site: "https://docs.mrrobot.app",
  // Sans ce réglage explicite, les tableaux ne sont pas rendus dans les pages MDX.
  markdown: { gfm: true },
  integrations: [
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page);
        return !pathname.startsWith("/en/") || translatedEnglishPages.includes(pathname);
      },
    }),
    starlight({
      title: "Documentation Mr. Robøt",
      titleDelimiter: "—",
      logo: {
        light: "./src/assets/title_logo_light.svg",
        dark: "./src/assets/title_logo_dark.svg",
        replacesTitle: true,
        alt: "Mr. Robøt Logo",
      },
      plugins: [
        starlightLlmsTxt(),
        //lunaria(),
        /* starlightCoolerCredit({
          customImage: './public/img/premium/premium_logo.png',
          customImageAlt: 'Mr. Robøt Premium Logo',
          credit: {
            title: {
              fr: "Obtenez Mr. Robøt Premium",
              en: "Get Mr. Robøt Premium",
            },
            href: "https://mrrobot.app/premium",
            description: {
              fr: "Débloquez des fonctionnalités exclusives avec un filtre anti-insultes avancées !",
              en: "Unlock exclusive features with an advanced swear filter!",
            },
          },
        }),*/
      ],
      routeMiddleware: "./src/starlightRouteData.ts",
      components: {
        Header: "./src/components/Header.astro",
        PageSidebar: "./src/components/PageSidebar.astro",
        PageTitle: "./src/components/PageTitle.astro",
      },
      head: [
        {
          tag: "meta",
          attrs: {
            name: "theme-color",
            content: "#311839",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "twitter:card",
            content: "summary_large_image",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "og:image",
            content: "https://docs.mrrobot.app/banner_seo.png",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "twitter:image",
            content: "https://docs.mrrobot.app/banner_seo.png",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "twitter:site",
            content: "@MrRobotApp",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "twitter:creator",
            content: "@MrRobotApp",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "og:type",
            content: "website",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "monetization",
            href: "https://ilp.uphold.com/ZrmQjNMeaZFJ",
          },
        },
      ],
      customCss: ["./src/assets/css/hello.css"],
      editLink: {
        baseUrl: "https://github.com/mrrobotdotapp/docs.mrrobot.app/edit/main/",
      },
      credits: true,
      lastUpdated: true,
      defaultLocale: "root",
      locales,
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/mrrobotdotapp/docs.mrrobot.app",
        },
        {
          icon: "blueSky",
          label: "BlueSky",
          href: "https://bsky.app/profile/mrrobot.app",
        },
        {
          icon: "discord",
          label: "Discord",
          href: "https://mrrobot.app/discord",
        },
      ],
      sidebar: [
        {
          label: "Démarrage",
          collapsed: true,
          translations: {
            en: "Getting started",
          },
          items: [{ autogenerate: { directory: "getting-started" } }],
        },
        {
          label: "Liste des commandes",
          link: "/commands/",
          translations: {
            en: "Command list",
          },
        },
        {
          label: "Commandes pour les membres",
          collapsed: true,
          translations: {
            en: "Member commands",
          },
          items: [
            { slug: "utility/help", label: "Panneau d'aide" },
            { slug: "utility/profil", label: "Profil d'un membre" },
            { slug: "utility/bienveillance", label: "Points de bienveillance" },
            { slug: "utility/rappel", label: "Rappels personnels" },
            { slug: "utility/welcome", label: "Souhaiter la bienvenue" },
            { slug: "utility/server", label: "Infos du serveur" },
            { slug: "utility/signaler", label: "Signaler un message" },
          ],
        },
        {
          label: "Commandes pour les modérateurs",
          collapsed: true,
          translations: {
            en: "Moderator commands",
          },
          items: [
            { autogenerate: { directory: "mod" } },
            { slug: "utility/announce", label: "Créer une annonce" },
          ],
        },
        {
          label: "Configuration",
          collapsed: false,
          translations: {
            en: "Configuration",
          },
          items: [
            {
              label: "Système de logs",
              collapsed: true,
              translations: {
                en: "Logs system",
              },
              items: [{ autogenerate: { directory: "configuration/logs" } }],
            },
            {
              label: "Filtre contre les insultes",
              collapsed: true,
              translations: {
                en: "Profanity filter",
              },
              items: [{ autogenerate: { directory: "configuration/swear" } }],
            },
            {
              label: "Protection anti-spam",
              collapsed: true,
              translations: {
                en: "Spam protection",
              },
              items: [{ autogenerate: { directory: "configuration/antispam" } }],
            },
            {
              label: "Templates AutoMod",
              collapsed: true,
              translations: {
                en: "AutoMod templates",
              },
              items: [{ autogenerate: { directory: "configuration/automod" } }],
            },
            {
              label: "Honeypot",
              link: "/configuration/honeypot/",
              translations: {
                en: "Honeypot",
              },
            },
            {
              label: "Mode Urgence",
              link: "/configuration/urgence/",
              translations: {
                en: "Emergency",
              },
            },
            {
              label: "Restauration des rôles",
              link: "/configuration/roles/",
              translations: {
                en: "Restoring Roles",
              },
            },
            {
              label: "Ciblage répété",
              link: "/configuration/ciblage/",
              translations: {
                en: "Repeated targeting",
              },
            },
            {
              label: "Avertissements",
              link: "/configuration/avertissements/",
              translations: {
                en: "Warnings",
              },
            },
            {
              label: "Apparence du robot",
              link: "/utility/appearance/",
              translations: {
                en: "Robot appearance",
              },
            },
          ],
        },
        /* {
          label: 'Premium',
          badge: { text: 'NOUVEAU', variant: 'tip' },
          translations: {
            en: 'Premium',
          },
          autogenerate: {directory: 'premium'},
        },*/
        {
          label: "Liens utiles",
          collapsed: true,
          translations: {
            en: "Useful links",
          },
          items: [
            {
              label: "Site web ↗",
              link: "https://mrrobot.app",
              attrs: { target: "_blank", rel: "noreferrer noopener" },
              translations: {
                en: "Website ↗",
              },
            },
            {
              label: "À propos ↗",
              link: "https://mrrobot.app/about",
              attrs: { target: "_blank", rel: "noreferrer noopener" },
              translations: {
                en: "About ↗",
              },
            },
            {
              label: "Changelogs ↗",
              link: "https://mrrobot.app/changelog",
              attrs: { target: "_blank", rel: "noreferrer noopener" },
              translations: {
                en: "Changelogs ↗",
              },
            },
            {
              label: "Serveur Discord ↗",
              link: "https://mrrobot.app/discord",
              attrs: { target: "_blank", rel: "noreferrer noopener" },
              translations: {
                en: "Discord server ↗",
              },
            },
            {
              label: "Contacter par e-mail ↗",
              link: "https://tally.so/r/3NyOlm",
              attrs: { target: "_blank", rel: "noreferrer noopener" },
              translations: {
                en: "Contact us by e-mail ↗",
              },
            },
          ],
        },
        {
          label: "Légal",
          collapsed: true,
          translations: {
            en: "Legal",
          },
          items: [
            {
              label: "Mentions légales ↗",
              link: "https://mrrobot.app/mentions",
              attrs: { target: "_blank", rel: "noreferrer noopener" },
              translations: {
                en: "Legals Mentions ↗",
              },
            },
            {
              label: "Politique de confidentialité ↗",
              link: "https://mrrobot.app/privacy",
              attrs: { target: "_blank", rel: "noreferrer noopener" },
              translations: {
                en: "Privacy ↗",
              },
            },
            {
              label: "Conditions d'utilisation ↗",
              link: "https://mrrobot.app/terms",
              attrs: { target: "_blank", rel: "noreferrer noopener" },
              translations: {
                en: "Terms of use ↗",
              },
            },
          ],
        },
      ],
    }),
    matomo({
      enabled: import.meta.env.PROD, // Only load in production
      host: "https://analytics.thomasbnt.dev/",
      setCookieDomain: "*.mrrobot.app",
      trackerUrl: "js/", // defaults to matomo.php
      srcUrl: "js/", // defaults to matomo.js
      siteId: 1,
      heartBeatTimer: 5,
      disableCookies: true,
      debug: false,
    }),
  ],
  redirects: {
    "/logs": "/configuration/logs",
    "/antispam": "/configuration/antispam",
    "/honeypot": "/configuration/honeypot",
    "/urgence": "/configuration/urgence",
    "/automod": "/configuration/automod",
    "/beta": "/getting-started/beta/",
    "/premium": "/premium/introduction/",
    "/mod/moderation": "/mod/sanctions/",
    "/utility/whois": "/utility/profil/",
    "/en/utility/whois": "/en/utility/profil/",
  },
});
