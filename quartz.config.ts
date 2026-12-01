import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Red2Blue Learning — Quartz 4 Configuration
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Red2Blue Learning",
    pageTitleSuffix: " · Purpe",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "es-ES",
    baseUrl: "purpesec.github.io/red2blue-quartz",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "created",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Space Grotesk",
        body: "Inter",
        code: "Noto Sans Mono",
      },
      colors: {
        lightMode: {
          light: "#f8f8f5",
          lightgray: "#e4e6ec",
          gray: "#9aa3b2",
          darkgray: "#2d3340",
          dark: "#131722",
          secondary: "#1b6ec2",
          tertiary: "#cf3455",
          highlight: "rgba(27, 110, 194, 0.10)",
          textHighlight: "#fde68a88",
        },
        darkMode: {
          light: "#0f131c",
          lightgray: "#22293a",
          gray: "#6e7a94",
          darkgray: "#d2d9e6",
          dark: "#f1f5fc",
          secondary: "#65baf5",
          tertiary: "#f0748e",
          highlight: "rgba(101, 186, 245, 0.12)",
          textHighlight: "#b3aa0255",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
    ],
  },
}

export default config
