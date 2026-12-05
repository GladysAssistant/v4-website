const externalIntegrations = require("./src/data/externalIntegrations.json");
const nativeIntegrations = require("./src/data/nativeIntegrations");
const integrationCategories = require("./src/data/integrationCategories");

// Pages of built-in integrations that are not an entry of the catalog: brand
// guides of the camera integration and a heating guide. Deprecated built-in
// integrations have no page: their URL redirects to the community integration
// that supersedes them (see _redirects).
const otherNativeDocs = [
  { doc: "imou", name: "Imou", category: "security" },
  { doc: "lsc", name: "LSC", category: "security" },
  { doc: "rollei", name: "Rollei", category: "security" },
  { doc: "pilot-wire", name: "Pilot wire", category: "climate" },
];

// The integration pages, built-in and community mixed, grouped by the
// categories of the catalog (each page under its first category) and sorted
// by name. One flat list would put every integration page in the sidebar of
// every other one: hundreds of links per page, thousands soon.
const integrationPages = [
  ...nativeIntegrations.map((integration) => ({
    id: `integrations/${integration.doc}`,
    name: integration.name.en,
    category: integration.categories[0],
  })),
  ...otherNativeDocs.map((doc) => ({
    id: `integrations/${doc.doc}`,
    name: doc.name,
    category: doc.category,
  })),
  ...externalIntegrations.integrations.map((integration) => ({
    id: `integrations/external/${integration.slug}`,
    name: integration.name,
    category: integration.categories[0] || "other",
  })),
].sort((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id));

const integrationItems = [
  ...integrationCategories,
  { key: "other", label: { en: "Other integrations" } },
]
  .map((category) => ({
    type: "category",
    label: category.label.en,
    collapsed: true,
    items: integrationPages
      .filter((page) => page.category === category.key)
      .map((page) => page.id),
  }))
  .filter((category) => category.items.length > 0);

module.exports = {
  docs: [
    {
      type: "category",
      label: "Installation",
      items: [
        "installation/hardware",
        "installation/mini-pc",
        "installation/raspberry-pi",
        "installation/recommended-hardware",
        "installation/docker",
        "installation/docker-compose",
        "installation/proxmox",
        "installation/synology",
        "installation/unraid",
        {
          id: "installation/freebox-delta",
          type: "doc",
          className: "fr-only",
        },
        "installation/migrate",
        "installation/migrate-from-home-assistant",
        "installation/phone",
        "installation/windows",
        "installation/logs",
        "installation/troubleshooting",
        "installation/faq",
      ],
    },
    {
      type: "category",
      label: "Using Gladys",
      items: [
        "using-gladys/chat",
        "using-gladys/activity",
        "using-gladys/devices",
        "using-gladys/calendar",
        "using-gladys/map",
        "using-gladys/houses-and-rooms",
        "using-gladys/users",
        "using-gladys/sessions",
        "using-gladys/profile",
        "using-gladys/backups",
        "using-gladys/background-jobs",
        "using-gladys/system-settings",
      ],
    },
    {
      type: "category",
      label: "Integrations",
      link: { type: "doc", id: "integrations/intro" },
      items: [
        "integrations/community-integrations",
        ...integrationItems,
        "integrations/deprecated-integrations",
      ],
    },
    {
      type: "category",
      label: "Scenes",
      items: [
        "scenes/intro",
        "scenes/variables",
        "scenes/math-functions",
        "scenes/device-state-changed-trigger",
        "scenes/scheduled-trigger",
        "scenes/weather-alert-trigger",
        "scenes/energy-price-trigger",
        "scenes/alarm-trigger",
        "scenes/gladys-started-trigger",
        "scenes/mqtt-message-trigger",
        "scenes/integration-triggers",
        "scenes/calendar-event-is-coming-trigger",
        "scenes/calendar-event-is-running-condition",
        "scenes/edf-tempo",
        "scenes/turn-on-off-the-switches-action",
        "scenes/set-device-value-action",
        "scenes/thermostat-schedule-action",
        "scenes/get-last-device-state-action",
        "scenes/wait-action",
        "scenes/continue-only-if-action",
        "scenes/if-then-else-action",
        "scenes/while-loop-action",
        "scenes/set-variable-action",
        "scenes/current-date-time-action",
        "scenes/calendar-events-action",
        "scenes/ask-ai-action",
        "scenes/play-notification-action",
        "scenes/play-media-action",
        "scenes/send-a-sms-action",
        "scenes/send-a-message-action",
        "scenes/send-camera-image-action",
        "scenes/send-a-zigbee2mqtt-message-action",
        "scenes/send-mqtt-message-action",
        "scenes/turn-on-off-the-lights-action",
        "scenes/http-request",
        "scenes/chain-action",
        "scenes/integration-actions",
        "scenes/house-empty",
        "scenes/house-no-longer-empty",
        "scenes/back-at-home",
        "scenes/left-home",
        "scenes/alarm-actions",
        "scenes/time-condition",
        "scenes/time-range-condition",
        "scenes/ecowatt-condition",
        "scenes/energy-price-condition",
        "scenes/sunset-sunrise",
        "scenes/zone",
      ],
    },
    {
      type: "category",
      label: "Dashboard",
      items: [
        "dashboard/intro",
        "dashboard/alarm",
        "dashboard/user-presence",
        "dashboard/weather",
        "dashboard/clock",
        "dashboard/sun",
        "dashboard/chart",
        "dashboard/gauge",
        "dashboard/voice-assistant",
        "dashboard/temperature-in-room",
        "dashboard/humidity-in-room",
        "dashboard/house-view",
        "dashboard/chips",
        "dashboard/actions",
        "dashboard/scene",
        "dashboard/camera",
        "dashboard/music",
        "dashboard/photo",
        "dashboard/link",
        "dashboard/devices",
        "dashboard/thermostat",
        "dashboard/energy-consumption",
        "dashboard/energy-price",
        "dashboard/edf-tempo",
        "dashboard/ecowatt",
        "dashboard/integration-widgets",
      ],
    },
    {
      type: "category",
      label: "API",
      items: ["api/data-model", "api/rest-api", "api/mqtt-api"],
    },
    {
      type: "category",
      label: "Development",
      items: [
        "dev/external-integrations",
        "dev/developing-a-service",
        "dev/setup-development-environment-mac-linux",
        "dev/setup-development-environment-windows",
        "dev/cypress-tests",
      ],
    },
    {
      type: "category",
      label: "Gladys Plus",
      items: [
        "plus/intro",
        "plus/plans",
        "plus/connect-gladys-plus",
        "plus/account",
        "plus/backups",
        "plus/two-factor-authentication",
        "plus/open-api",
      ],
    },
  ],
};
