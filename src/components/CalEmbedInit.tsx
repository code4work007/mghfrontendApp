import { useEffect } from "react";
import { getCalApi } from "@calcom/embed-react";
import { CAL_NAMESPACE } from "@/lib/cal";

// Loads the Cal.com embed script once and applies UI defaults. Any element
// carrying the data-cal-* attributes (see calButtonProps) opens the modal.
const CalEmbedInit = () => {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: CAL_NAMESPACE });
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
    })();
  }, []);

  return null;
};

export default CalEmbedInit;
