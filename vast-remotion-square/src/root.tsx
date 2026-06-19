import React from 'react';
import {Composition} from 'remotion';
import {VastIdentity, vastIdentitySchema} from './vast-identity';

export const Root: React.FC = () => {
  return (
    <Composition
      id="VastIdentity"
      component={VastIdentity}
      schema={vastIdentitySchema}
      durationInFrames={240}
      fps={30}
      width={1080}
      height={1080}
      defaultProps={{"wheelWords":["honest.","kind.","intelligent.","useful.","connected."],"layoutX":94,"layoutY":541,"prefixWidth":422,"identityScale":1,"anchorShiftX":-92,"anchorShiftY":126,"anchorScale":0.88,"wheelFrameStep":22}}
    />
  );
};
