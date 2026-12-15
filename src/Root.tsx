import { Composition } from "remotion";
import { MotionIntro, motionIntroSchema } from "./MotionIntro";
import { FarmSong } from "./FarmSong";
import { FPS, TOTAL } from "./farm/timing";
import { MotionAd } from "./MotionAd";
import { adCopy } from "./ad/copy";
import { TOTAL as AD_TOTAL } from "./ad/anim";

export const RemotionRoot: React.FC = () => {
  return (
    <>
    <Composition
      id="MotionIntro"
      component={MotionIntro}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        title: "موشن جرافيك",
        subtitle: "فيديو متحرك باستخدام Remotion و React",
        features: ["تصميم", "حركة", "إبداع"],
        brand: "اسم البراند",
        tagline: "شكراً للمشاهدة",
      } satisfies motionIntroSchema}
    />
    <Composition
      id="MotionAd"
      component={MotionAd}
      durationInFrames={AD_TOTAL}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={adCopy}
    />
    <Composition
      id="FarmSong"
      component={FarmSong}
      durationInFrames={TOTAL}
      fps={FPS}
      width={1080}
      height={1920}
    />
    </>
  );
};
