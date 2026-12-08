/** The site brand: the GVSU "GV" logo next to the LAKERPOOL wordmark. Used in the nav, footer, and app headers. */
export default function BrandLockup() {
  return <>
    {/* GVSU trademark: see "Branding" in README.md before reusing it elsewhere. */}
    <img className="brand-logo" src="/brand/gvsu-gv.png" alt="GVSU" width={236} height={148} />
    <span>LAKER<span className="brand-light">POOL</span></span>
  </>;
}
