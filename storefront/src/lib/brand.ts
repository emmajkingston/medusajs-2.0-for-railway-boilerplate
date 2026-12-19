/**
 * Shop-specific copy and contact details, kept in one place so a rename
 * (the store name itself comes from NEXT_PUBLIC_STORE_NAME) touches one file.
 */
export const BRAND = {
  tagline: "Technical diving gear, chosen by people who dive it.",
  heroTitle: "Gear for the dive past the daylight.",
  heroText:
    "Scooters, primary lights and heating for technical, cave and rebreather divers. A short list, picked by instructors who dive it.",
  phone: "+1 602 363 9041",
  phoneHref: "tel:+16023639041",
  email: "james@bocktechnical.com",
  location: "Phoenix, Arizona",
  promises: [
    {
      label: "Ask an instructor",
      text: "Not sure which light or scooter fits your diving? Call before you buy.",
    },
    {
      label: "Ships from the brands",
      text: "Most orders drop-ship straight from Seacraft, DIVEPRO, Sea Ya and Venture Heat.",
    },
    {
      label: "Phoenix pickup",
      text: "Local to the Valley? Call to arrange pickup in Phoenix instead of shipping.",
    },
  ],
}

/** Short descriptions for the category tiles, keyed by category handle. */
export const CATEGORY_BLURBS: Record<string, string> = {
  scooters: "DPVs for long cave and wreck penetrations",
  lights: "Primary canisters, backups and handhelds",
  heating: "Heated vests, batteries and controllers",
  accessories: "Mounts, navigation and the small stuff",
}
