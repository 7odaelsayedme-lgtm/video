import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile } from "remotion";
import { CUTS, TOTAL } from "./ad/anim";
import { Backdrop } from "./ad/Backdrop";
import type { AdCopy } from "./ad/copy";
import { CutWipes, Corners, Grain, Vignette, Watermark } from "./ad/Overlays";
import { Cta } from "./ad/scenes/Cta";
import { Hook } from "./ad/scenes/Hook";
import { Problem } from "./ad/scenes/Problem";
import { Process } from "./ad/scenes/Process";
import { Reveal } from "./ad/scenes/Reveal";
import { Services } from "./ad/scenes/Services";
import { fontFamily } from "./ad/theme";

const span = (from: number, to: number) => ({ from, durationInFrames: to - from });

// 24s vertical promo for a motion graphics studio.
export const MotionAd: React.FC<AdCopy> = (c) => {
  return (
    <AbsoluteFill style={{ fontFamily, direction: "rtl" }}>
      <Html5Audio
        src={staticFile("audio/ad-music.mp3")}
        volume={(f) =>
          interpolate(f, [0, 4, TOTAL - 45, TOTAL], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        }
      />
      <Backdrop />
      <Sequence {...span(CUTS.hook, CUTS.problem)} name="Hook">
        <Hook words={c.hook} />
      </Sequence>
      <Sequence {...span(CUTS.problem, CUTS.reveal)} name="Problem">
        <Problem top={c.problemTop} bottom={c.problemBottom} />
      </Sequence>
      <Sequence {...span(CUTS.reveal, CUTS.services)} name="Reveal">
        <Reveal top={c.revealTop} title={c.revealTitle} badge={c.revealBadge} />
      </Sequence>
      <Sequence {...span(CUTS.services, CUTS.process)} name="Services">
        <Services title={c.servicesTitle} items={c.services} />
      </Sequence>
      <Sequence {...span(CUTS.process, CUTS.cta)} name="Process">
        <Process title={c.processTitle} steps={c.steps} />
      </Sequence>
      <Sequence {...span(CUTS.cta, CUTS.end)} name="CTA">
        <Cta reveal={c.logoReveal} question={c.ctaQuestion} line={c.ctaLine} button={c.ctaButton} handle={c.handle} website={c.website} />
      </Sequence>
      <Watermark brand={c.brand} logo={c.logo} />
      <Vignette />
      <Corners />
      <Grain />
      <CutWipes />
    </AbsoluteFill>
  );
};
