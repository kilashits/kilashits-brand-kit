import React from "react";
import { Composition } from "remotion";
import { LogoMotion, LogoProps } from "./LogoMotion";
import { PhoneMotion, PhoneProps } from "./PhoneMotion";
import { OutroMotion, OutroProps } from "./OutroMotion";

export const RemotionRoot: React.FC = () => {
  const logo = { width: 1920, height: 1080, fps: 30, durationInFrames: 150 };
  const phone = { width: 1080, height: 1350, fps: 30, durationInFrames: 210 };
  return (
    <>
      <Composition id="LogoDark" component={LogoMotion} {...logo} defaultProps={{ bg: "dark", textColor: "white" } as LogoProps} />
      <Composition id="LogoTransparentWhite" component={LogoMotion} {...logo} defaultProps={{ bg: "transparent", textColor: "white" } as LogoProps} />
      <Composition id="LogoTransparentInk" component={LogoMotion} {...logo} defaultProps={{ bg: "transparent", textColor: "ink" } as LogoProps} />
      <Composition id="PhoneDark" component={PhoneMotion} {...phone} defaultProps={{ bg: "dark" } as PhoneProps} />
      <Composition id="PhoneTransparent" component={PhoneMotion} {...phone} defaultProps={{ bg: "transparent" } as PhoneProps} />
      <Composition id="OutroVertical" component={OutroMotion} width={1080} height={1920} fps={30} durationInFrames={180} defaultProps={{ layout: "vertical" } as OutroProps} />
      <Composition id="OutroWide" component={OutroMotion} width={1920} height={1080} fps={30} durationInFrames={180} defaultProps={{ layout: "wide" } as OutroProps} />
    </>
  );
};
