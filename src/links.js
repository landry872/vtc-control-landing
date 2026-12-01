const officialSite = "https://www.vtccontrol.com";
const email = "mailto:support@vtccontrol.com";
const contactNumber = "+2250718388731";

export const links = {
  demo:
    import.meta.env.VITE_DEMO_URL ||
    email +
      "?subject=" +
      encodeURIComponent("Demande de démonstration VTC Control"),
  trial: officialSite + "/auth/register",
  login: officialSite + "/dashboard",
  about: officialSite + "/about",
  legal: officialSite + "/legal-notice",
  terms: officialSite + "/terms-of-use",
  appStore: "https://apps.apple.com/app/vtc-control/id6479395717",
  googlePlay: "https://play.google.com/store/apps/details?id=com.psa.admin.vtc",
  contact: email,
  whatsapp:
    import.meta.env.VITE_WHATSAPP_URL ||
    "https://wa.me/" + contactNumber.slice(1),
  phone: "tel:" + contactNumber,
  phoneLabel: "+225 07 18 38 87 31",
  linkedin: "https://www.linkedin.com/company/vtccontrol/",
  facebook: import.meta.env.VITE_FACEBOOK_URL,
  youtube: import.meta.env.VITE_YOUTUBE_URL,
};
