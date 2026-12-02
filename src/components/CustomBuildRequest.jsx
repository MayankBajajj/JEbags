import Reveal from "./Reveal";
import Icon from "./Icon";
import Button from "./Button";

const pointers = [
  { icon: "layers", label: "Material & finish" },
  { icon: "settings-2", label: "Color & branding" },
  { icon: "ruler", label: "Size & dimensions" },
  { icon: "boxes", label: "Order quantity" },
];

export default function CustomBuildRequest({ onRequest }) {
  return (
    <section className="bg-beige-100 py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="rounded-2xl border border-ink-900/10 bg-white p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center gap-8 sm:gap-10">
          <div className="flex-1">
            <span className="inline-block text-xs tracking-[0.25em] font-semibold text-gold-600 uppercase mb-2">
              OEM / ODM
            </span>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl text-ink-950 mb-3">
              Tell Us What You're Building
            </h2>
            <p className="text-sm sm:text-base text-ink-700 leading-relaxed mb-5 max-w-lg">
              Send your own specifications and reference photos — material, color, size, branding,
              quantity, anything you already have in mind — and our team will turn it into a bulk
              order quote.
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 max-w-md">
              {pointers.map((item) => (
                <div key={item.label} className="flex items-center gap-2.5">
                  <Icon name={item.icon} size={17} className="text-gold-600 shrink-0" />
                  <span className="text-sm font-medium text-ink-800">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="sm:w-64 shrink-0">
            <Button type="button" onClick={onRequest} variant="primary" className="w-full">
              Start Your Custom Build
            </Button>
            <p className="mt-3 text-xs text-ink-700/60 text-center sm:text-left">
              You'll be able to describe your build and attach photos on the next step.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
