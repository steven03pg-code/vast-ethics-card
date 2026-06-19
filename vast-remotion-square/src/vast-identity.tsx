import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {z} from 'zod';

export const vastIdentitySchema = z.object({
  wheelWords: z.array(z.string()).min(1).max(8),
  layoutX: z.number().min(-240).max(360),
  layoutY: z.number().min(120).max(620),
  prefixWidth: z.number().min(240).max(760),
  identityScale: z.number().min(0.65).max(1.35),
  anchorShiftX: z.number().min(-360).max(180),
  anchorShiftY: z.number().min(-80).max(260),
  anchorScale: z.number().min(0.55).max(1.15),
  wheelFrameStep: z.number().min(12).max(42),
});

type VastIdentityProps = z.infer<typeof vastIdentitySchema>;

const ink = '#111318';
const paper = '#f6efd9';
const paperEdge = '#e7dcc4';
const softWhite = '#fffdfa';
const amber = '#b98410';

const clamp = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

const smooth = (frame: number, input: [number, number], output: [number, number]) =>
  interpolate(frame, input, output, {...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1)});

const wheelStep = 112;

export const VastIdentity: React.FC<VastIdentityProps> = ({
  wheelWords,
  layoutX,
  layoutY,
  prefixWidth: maxPrefixWidth,
  identityScale,
  anchorShiftX,
  anchorShiftY,
  anchorScale,
  wheelFrameStep,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const vastIn = spring({frame, fps, config: {damping: 18, stiffness: 80}});
  const prefixIn = smooth(frame, [30, 48], [0, 1]);
  const youToWe = smooth(frame, [70, 84], [0, 1]);
  const anchorShift = smooth(frame, [112, 136], [0, 1]);
  const wheelIn = smooth(frame, [130, 146], [0, 1]);
  const finalIn = smooth(frame, [212, 226], [0, 1]);

  const wordSystemX = interpolate(anchorShift, [0, 1], [0, anchorShiftX]);
  const wordSystemY = interpolate(anchorShift, [0, 1], [0, anchorShiftY]);
  const wordSystemScale = interpolate(anchorShift, [0, 1], [identityScale, anchorScale]);
  const prefixWidth = interpolate(anchorShift, [0, 1], [maxPrefixWidth * prefixIn, 0]);
  const prefixOpacity = interpolate(anchorShift, [0, 0.5, 1], [prefixIn, prefixIn, 0]);

  const wheelIndex = Math.min(Math.max(Math.floor((frame - 148) / wheelFrameStep), 0), wheelWords.length - 1);
  const wheelProgress = smooth(frame, [148 + wheelIndex * wheelFrameStep, 160 + wheelIndex * wheelFrameStep], [0, 1]);
  const wheelY = -(wheelIndex + wheelProgress) * wheelStep;

  const identityOpacity = interpolate(finalIn, [0, 1], [1, 0]);
  const finalY = interpolate(finalIn, [0, 1], [28, 0]);

  return (
    <AbsoluteFill style={styles.root}>
      <div style={styles.paperTexture} />
      <div style={styles.spotlight} />

      <div
        style={{
          ...styles.identity,
          left: layoutX,
          top: layoutY,
          opacity: identityOpacity,
          transform: `translate(${wordSystemX}px, ${wordSystemY}px) scale(${wordSystemScale})`,
        }}
      >
        <div style={{...styles.prefixMask, width: prefixWidth, opacity: prefixOpacity}}>
          <div
            style={{
              ...styles.prefix,
              transform: `translateX(${interpolate(prefixIn, [0, 1], [-92, 0])}px)`,
              filter: `blur(${interpolate(prefixIn, [0, 1], [10, 0])}px)`,
            }}
          >
            <span style={styles.nounMask}>
              <span
                style={{
                  ...styles.noun,
                  transform: `translateY(${-youToWe * 112}px)`,
                  opacity: interpolate(youToWe, [0, 0.8], [1, 0], clamp),
                }}
              >
                You
              </span>
              <span
                style={{
                  ...styles.noun,
                  transform: `translateY(${112 - youToWe * 112}px)`,
                  opacity: interpolate(youToWe, [0.2, 1], [0, 1], clamp),
                }}
              >
                We
              </span>
            </span>
            <span>are</span>
          </div>
        </div>

        <span
          style={{
            ...styles.vast,
            opacity: vastIn,
            transform: `translateY(${interpolate(vastIn, [0, 1], [22, 0])}px) scale(${interpolate(vastIn, [0, 1], [0.96, 1])})`,
          }}
        >
          Vast
        </span>

        <span style={{...styles.is, opacity: wheelIn}}>is</span>
        <span style={{...styles.wheelMask, opacity: wheelIn, width: interpolate(wheelIn, [0, 1], [0, 430])}}>
          <span style={{...styles.wheelTrack, transform: `translateY(${wheelY}px)`}}>
            {wheelWords.map((word) => (
              <span key={word} style={styles.wheelWord}>
                {word}
              </span>
            ))}
          </span>
        </span>
      </div>

      <div
        style={{
          ...styles.accentBar,
          opacity: wheelIn * identityOpacity,
          transform: `scaleX(${wheelIn})`,
        }}
      />

      <div
        style={{
          ...styles.final,
          opacity: finalIn,
          transform: `translateY(${finalY}px)`,
        }}
      >
        <div style={styles.finalBrand}>Vast</div>
        <div style={styles.finalLine}>the vegan assistant for everything.</div>
        <div style={styles.finalRule} />
      </div>
    </AbsoluteFill>
  );
};

const styles: Record<string, React.CSSProperties> = {
  root: {
    background: `radial-gradient(circle at 48% 42%, ${softWhite} 0%, ${paper} 42%, ${paperEdge} 100%)`,
    color: ink,
    fontFamily: '"Avenir Next", "Helvetica Neue", sans-serif',
    overflow: 'hidden',
  },
  paperTexture: {
    position: 'absolute',
    inset: 0,
    backgroundImage:
      "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.72' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
    opacity: 0.035,
    mixBlendMode: 'multiply',
  },
  spotlight: {
    position: 'absolute',
    inset: '120px 100px auto auto',
    width: 580,
    height: 580,
    background: 'radial-gradient(circle, rgba(255,255,255,0.46), rgba(255,255,255,0))',
  },
  identity: {
    position: 'absolute',
    left: 126,
    top: 406,
    display: 'flex',
    alignItems: 'center',
    height: 150,
    whiteSpace: 'nowrap',
    transformOrigin: 'left center',
  },
  prefixMask: {
    height: 172,
    overflow: 'hidden',
    flex: '0 0 auto',
  },
  prefix: {
    display: 'flex',
    alignItems: 'center',
    gap: 22,
    height: 172,
    paddingRight: 34,
    color: softWhite,
    fontFamily: '"Avenir Next", "Helvetica Neue", sans-serif',
    fontSize: 108,
    fontWeight: 700,
    letterSpacing: 0,
    textShadow: '-12px 0 30px rgba(17,19,24,0.26), -4px 0 10px rgba(17,19,24,0.2)',
  },
  nounMask: {
    position: 'relative',
    display: 'inline-block',
    width: 238,
    height: 150,
    overflow: 'hidden',
  },
  noun: {
    position: 'absolute',
    left: 0,
    top: 0,
    display: 'flex',
    alignItems: 'center',
    width: 238,
    height: 150,
  },
  vast: {
    display: 'inline-block',
    color: '#050506',
    fontSize: 148,
    fontWeight: 900,
    letterSpacing: 0,
    lineHeight: 1,
  },
  is: {
    marginLeft: 30,
    marginRight: 24,
    color: ink,
    fontSize: 86,
    fontWeight: 500,
  },
  wheelMask: {
    position: 'relative',
    display: 'inline-block',
    height: wheelStep,
    overflow: 'hidden',
  },
  wheelTrack: {
    position: 'absolute',
    left: 0,
    top: 0,
    display: 'flex',
    flexDirection: 'column',
  },
  wheelWord: {
    display: 'flex',
    alignItems: 'center',
    height: wheelStep,
    color: amber,
    fontFamily: 'Georgia, serif',
    fontSize: 84,
    fontStyle: 'italic',
    fontWeight: 500,
    letterSpacing: 0,
  },
  accentBar: {
    position: 'absolute',
    left: 126,
    top: 740,
    width: 260,
    height: 8,
    borderRadius: 999,
    background: amber,
    transformOrigin: 'left center',
  },
  final: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
    padding: '0 104px 126px',
    background: '#090909',
    color: paper,
  },
  finalBrand: {
    color: '#ffcc00',
    fontSize: 92,
    fontWeight: 900,
    lineHeight: 1,
    marginBottom: 38,
  },
  finalLine: {
    width: 780,
    fontSize: 88,
    fontWeight: 650,
    lineHeight: 1.08,
    letterSpacing: 0,
  },
  finalRule: {
    width: 220,
    height: 8,
    borderRadius: 999,
    background: '#ffcc00',
    marginTop: 52,
  },
};
