import { useEffect } from "react";

import { useInstance } from "@/features/instance/queries";
import { productDocumentTitle } from "@/lib/product";

/** Keep the browser title aligned with the theme's product identity. */
export default function ProductIdentity() {
  const instance = useInstance();

  useEffect(() => {
    document.title = productDocumentTitle(instance.data?.name);
  }, [instance.data?.name]);

  return null;
}
