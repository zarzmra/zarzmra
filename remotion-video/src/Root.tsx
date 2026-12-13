import React from 'react';
import {Composition} from 'remotion';
import {ZamoraVideo} from './Composition';

export const Root: React.FC = () => (
  <>
    <Composition id="ZamoraHorizontal" component={ZamoraVideo} durationInFrames={900} fps={30} width={1920} height={1080} />
    <Composition id="ZamoraVertical" component={ZamoraVideo} durationInFrames={900} fps={30} width={1080} height={1920} />
  </>
);
