import React from "react";
import { Composition, staticFile } from "remotion";
import { Story, Scene, Thumb } from "./Story";

const FPS = 30;
type P = { slug: string; index?: number };
const load = async (slug: string) => {
  const r = await fetch(staticFile(`stories/${slug}/story.json`));
  return r.json() as Promise<{ title: string; scenes: Scene[]; shorts: { from: string; to: string }[] }>;
};
const pick = (scenes: Scene[], shorts: { from: string; to: string }[], index?: number) => {
  if (index === undefined) return scenes;
  const sh = shorts[index];
  const a = scenes.findIndex((s) => s.id === sh.from), b = scenes.findIndex((s) => s.id === sh.to);
  return scenes.slice(a, b + 1);
};
const meta = (vertical: boolean) => async ({ props }: { props: P }) => {
  const st = await load(props.slug);
  const scenes = pick(st.scenes, st.shorts, props.index);
  const frames = scenes.reduce((a, s) => a + Math.round(s.duration * FPS), 0);
  return { durationInFrames: frames, props: { ...props, scenes, vertical } };
};

const thumbMeta = async ({ props }: { props: P }) => { const st = await load(props.slug); return { props: { ...props, scenes: st.scenes.slice(0, 1), title: st.title } }; };
export const Root: React.FC = () => (
  <>
    <Composition id="Thumb" component={Thumb as any} width={1280} height={720} fps={FPS} durationInFrames={60} defaultProps={{ slug: "demo" }} calculateMetadata={thumbMeta as any} />
    <Composition id="Long" component={Story as any} width={1920} height={1080} fps={FPS}
      durationInFrames={30} defaultProps={{ slug: "demo" }} calculateMetadata={meta(false) as any} />
    <Composition id="Short" component={Story as any} width={1080} height={1920} fps={FPS}
      durationInFrames={30} defaultProps={{ slug: "demo", index: 0 }} calculateMetadata={meta(true) as any} />
  </>
);
