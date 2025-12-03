import React from 'react';
import Cursor from 'target-cursor'; // importa il pacchetto che stai usando

export default function TargetCursor({ spinDuration, hideDefaultCursor, parallaxOn }) {
  return <Cursor spinDuration={spinDuration} hideDefaultCursor={hideDefaultCursor} parallaxOn={parallaxOn} />;
}
