import { useEffect, useState, type ImgHTMLAttributes } from "react";

/** Touch layouts fetch photos up front, without relying on lazy-load/compositor timing. */
export function PortfolioImage({ loading, decoding = "async", ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const [smallScreen, setSmallScreen] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 1279px)");
    const update = () => setSmallScreen(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return <img {...props} decoding={smallScreen ? "sync" : decoding} loading={smallScreen ? "eager" : loading} />;
}