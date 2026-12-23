import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

const impact = [
  { value: "86.8%", title: "Lower command-based Redis cost", project: "SwiftTopUp", description: "Redis command use fell from 212.9 to 28 commands per minute during a 48-hour test. At the same Upstash pay-as-you-go rate, that means 86.8% lower command-based cost.", note: "Measured over 48 hours · same per-command rate", href: "/projects/swifttopup#outcomes" },
  { value: "~20%", title: "Faster plate recognition processing", project: "Vehicle Recognition", description: "OCR processing fell from roughly 16 seconds to under 13 seconds after image-handling and OCR optimizations. The result was tested across 100 license plates; users can also correct a plate without rerunning recognition.", note: "Tested across 100 license plates · timings documented in the project README", href: "/projects/vehicle-license-app#outcomes" },
  { value: "Live", title: "An assessment people can use", project: "Career Compass", description: "The assessment, server-side scoring and saved progress are implemented in a live web app that anyone can try.", note: "Implemented product · live public web app", href: "/projects/career-guidance-app#outcomes" },
];

export default function SelectedImpact() {
  return (
    <section id="impact" className="impact-section site-container" aria-labelledby="impact-heading">
      <div className="section-intro">
        <div><p className="eyebrow text-accent">01 / Engineering impact</p><h2 id="impact-heading" className="section-title">Selected impact.</h2></div>
        <p>Selected results with their context, evidence and limits. Each one leads back to the work.</p>
      </div>
      <div className="impact-list">
        {impact.map((item) => <article className="impact-row" key={item.href}>
          <span className="impact-value">{item.value}</span>
          <div className="impact-result"><p className="eyebrow">{item.project}</p><h3><Link href={item.href}>{item.title}<FiArrowUpRight aria-hidden="true" /></Link></h3></div>
          <div className="impact-context"><p>{item.description}</p><span>{item.note}</span></div>
        </article>)}
      </div>
    </section>
  );
}
