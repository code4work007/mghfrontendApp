// Shared Cal.com embed config. Buttons spread `calButtonProps` to open the
// scheduling modal that is initialized once by <CalEmbedInit />.
export const CAL_NAMESPACE = "30min";
export const CAL_LINK = "blobtek/30min";
export const CAL_CONFIG = JSON.stringify({
  layout: "month_view",
  useSlotsViewOnSmallScreen: "true",
});

export const calButtonProps = {
  "data-cal-namespace": CAL_NAMESPACE,
  "data-cal-link": CAL_LINK,
  "data-cal-config": CAL_CONFIG,
} as const;
