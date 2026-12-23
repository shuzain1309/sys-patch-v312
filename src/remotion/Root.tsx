import React from 'react';
import {Composition} from 'remotion';
import * as S from './current_script';
// Longform scripts export only Video/total/fps -> 1920x1080 Main, unchanged.
// Short scripts also export SHORT_W/SHORT_H/VideoShort -> native 1080x1920.
const s: any = S as any;
export const Root: React.FC = () => (
  <Composition id="Main" component={s.VideoShort ?? s.Video} durationInFrames={s.total}
    fps={s.fps} width={s.SHORT_W ?? 1920} height={s.SHORT_H ?? 1080} />
);
