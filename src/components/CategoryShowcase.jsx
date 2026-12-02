import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import Icon from "./Icon";
import { categoryGroups } from "../data/content";

import trolleyPhoto from "../assets/photos/product-b-trolley.png";
import giftPhoto from "../assets/photos/gifting-flatlay.png";
import sleevePhoto from "../assets/photos/product-b-laptop-sleeve.png";

// Real uploaded product photos, cropped (via Cloudinary transform params) to
// isolate one clean shot out of what's otherwise a multi-panel marketing
// sheet — the uploads for these categories don't have a plain single-subject
// image on their own. Categories with no usable real photo (no product
// uploaded yet, or every upload is an unusable composite/mislabeled image)
// keep the static placeholder below instead of risking a broken-looking crop.
const CLOUDINARY_BASE = "https://res.cloudinary.com/mfxoecx9/image/upload";
const curatedPhotoFor = {
  "Backpacks & Business Bags": `${CLOUDINARY_BASE}/c_crop,x_0,y_0,w_620,h_660/v1795114993/jebags/products/ac6posbnywyff9d5psr1.jpg`,
  "Delivery & Insulated Bags": `${CLOUDINARY_BASE}/c_crop,x_930,y_130,w_300,h_600/v1795115125/jebags/products/xcrctgb8iiumixc8rvpv.jpg`,
  "Tote, Canvas & Eco Bags": `${CLOUDINARY_BASE}/c_crop,x_10,y_615,w_220,h_270/v1795421100/jebags/products/q1fy2cofc7l6joyg0yqq.jpg`,
};

// placeholder mockups — used only where no usable real photo exists yet
const fallbackPhotoFor = {
  "Travel & Luggage": trolleyPhoto,
  "Corporate Gifting & Events": giftPhoto,
  "Organizers & Pouches": sleevePhoto,
};

export default function CategoryShowcase({ count = 6 }) {
  const groups = categoryGroups.slice(0, count);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {groups.map((group, i) => (
        <Reveal key={group.title} delay={i * 0.05}>
          <Link to={`/products?category=${encodeURIComponent(group.title)}`} className="group block">
            <div className="relative aspect-square rounded-xl bg-beige-100 overflow-hidden">
              <img
                src={curatedPhotoFor[group.title] || fallbackPhotoFor[group.title]}
                alt={group.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="pointer-events-none select-none absolute left-2 top-0 font-display font-bold text-5xl sm:text-6xl text-cream-50/30 leading-none">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-cream-50 border border-ink-900/10 flex items-center justify-center group-hover:bg-ink-950 group-hover:scale-110 transition-all duration-300">
                <Icon name="arrow-right" size={14} className="text-ink-900 group-hover:text-cream-50 group-hover:translate-x-0.5 transition-all duration-300" />
              </span>
            </div>
            <h3 className="mt-2.5 sm:mt-3 text-sm font-semibold text-ink-950 leading-tight line-clamp-1">{group.title}</h3>
            <p className="mt-0.5 text-xs text-ink-700/70 leading-tight line-clamp-1 sm:line-clamp-2">
              {group.items.slice(0, 3).join(" | ")}
            </p>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
