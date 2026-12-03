import OpenGraphImage from "./opengraph-image";
import data from "@/data/index.json";

export const dynamic = "force-static";
export const alt = `${data.name} — Full Stack Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default OpenGraphImage;
