import { useState, useEffect } from "react";
import DesktopDesign from "./imports/1440";
import TabletDesign from "./imports/990";
import MobileDesign from "./imports/375";

export default function App() {
  const [viewport, setViewport] = useState<"mobile" | "tablet" | "desktop">("desktop");

  useEffect(() => {
    const checkViewport = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setViewport("mobile");
      } else if (width < 1200) {
        setViewport("tablet");
      } else {
        setViewport("desktop");
      }
    };

    checkViewport();
    window.addEventListener("resize", checkViewport);

    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  if (viewport === "mobile") return <MobileDesign />;
  if (viewport === "tablet") return <TabletDesign />;
  return <DesktopDesign />;
}