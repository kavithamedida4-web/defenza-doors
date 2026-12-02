declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function pushDataLayer(payload: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

export function trackCallClick(clickLocation: "top_bar" | "sticky_footer" | "hero") {
  pushDataLayer({
    event: "call_click",
    click_location: clickLocation,
    phone_number: "+919010600096",
  });
}

export function trackWhatsAppClick(
  clickLocation: "top_bar" | "hero" | "product_card" | "sticky_footer",
  clickUrl: string
) {
  pushDataLayer({
    event: "whatsapp_click",
    click_location: clickLocation,
    destination: "WhatsApp",
    click_url: clickUrl,
  });
}

export function trackGenerateLead(doorRequirement: string) {
  pushDataLayer({
    event: "generate_lead",
    form_id: "hero_quote_form",
    service: "Steel Doors",
    location: "Gachibowli",
    lead_type: "Steel Door Quote",
    form_location: "Hero Section",
    door_requirement: doorRequirement,
  });
}

export function trackVirtualTourInteract() {
  pushDataLayer({
    event: "virtual_tour_interact",
    section: "showroom_tour",
    type: "360_street_view",
  });
}
