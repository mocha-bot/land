import { Box } from '@chakra-ui/react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

/*
 * Hero visual: the room is the Mocha planet in the middle, servers sit on its
 * orbit. A message typed in one server travels into the room as a light trail,
 * the room pulses, and the message lands in every other server, tagged with
 * where it came from. Then another server replies the same way.
 */

const FONT = 'var(--font-plus-jakarta-sans), system-ui, sans-serif';
const YELLOW = '#FAF089';

type NodeKey = 'PA' | 'GJ' | 'ID';

type ServerNode = {
  key: NodeKey;
  x: number;
  y: number;
  label: string;
  light: string;
  dark: string;
  // where this server's message chip sits; `right` anchors the chip's right edge at x
  chip: { x: number; y: number; align: 'left' | 'right' };
};

const HUB = { x: 200, y: 180 };

const NODES: Record<NodeKey, ServerNode> = {
  PA: {
    key: 'PA',
    x: 64,
    y: 140,
    label: 'Pixel Art',
    light: '#c3dafe',
    dark: '#3b6fb6',
    chip: { x: 8, y: 64, align: 'left' },
  },
  GJ: {
    key: 'GJ',
    x: 336,
    y: 140,
    label: 'Game Jam',
    light: '#c6f6d5',
    dark: '#2f7a55',
    chip: { x: 392, y: 64, align: 'right' },
  },
  ID: {
    key: 'ID',
    x: 200,
    y: 275,
    label: 'Indie Devs',
    light: '#fed7aa',
    dark: '#b0702f',
    chip: { x: 236, y: 261, align: 'left' },
  },
};

// Each server reaches the room along its own curve; outbound uses the reverse.
const INBOUND: Record<NodeKey, string> = {
  PA: 'M64,140 Q128,194 200,180',
  GJ: 'M336,140 Q272,194 200,180',
  ID: 'M200,275 Q186,228 200,180',
};
const OUTBOUND: Record<NodeKey, string> = {
  PA: 'M200,180 Q128,194 64,140',
  GJ: 'M200,180 Q272,194 336,140',
  ID: 'M200,180 Q186,228 200,275',
};

type Exchange = { from: NodeKey; to: NodeKey[]; text: string };

const EXCHANGES: Exchange[] = [
  { from: 'PA', to: ['GJ', 'ID'], text: 'anyone up for the jam?' },
  { from: 'GJ', to: ['PA', 'ID'], text: 'count us in 🙌' },
];

type Step = 'typing' | 'inbound' | 'hub' | 'outbound' | 'delivered';

// ms from the start of an exchange
const TIMELINE: [Step, number][] = [
  ['typing', 0],
  ['inbound', 900],
  ['hub', 1550],
  ['outbound', 1750],
  ['delivered', 2400],
];
const EXCHANGE_MS = 4200;

type ChipState = { kind: 'typing' } | { kind: 'message'; from: NodeKey };

function LinkIcon({ x, y }: { x: number; y: number }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(0.5)`}
      fill='none'
      stroke={YELLOW}
      strokeWidth='2.5'
      strokeLinecap='round'
      strokeLinejoin='round'>
      <path d='M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71' />
      <path d='M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71' />
    </g>
  );
}

function TypingDots({ x, y }: { x: number; y: number }) {
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <motion.circle
          key={i}
          cx={x + i * 9}
          cy={y}
          r='2.6'
          fill='rgba(255,255,255,0.85)'
          animate={{ opacity: [0.25, 1, 0.25] }}
          transition={{
            duration: 1,
            repeat: Infinity,
            delay: i * 0.16,
            ease: 'easeInOut',
          }}
        />
      ))}
    </g>
  );
}

function Chip({
  node,
  state,
  text,
}: {
  node: ServerNode;
  state: ChipState;
  text: string;
}) {
  const sender = state.kind === 'message' ? NODES[state.from] : node;
  const width =
    state.kind === 'typing' ? 52 : Math.round(36 + text.length * 5.6);
  const isRelayed = state.kind === 'message' && state.from !== node.key;
  const x = node.chip.align === 'right' ? node.chip.x - width : node.chip.x;
  const { y } = node.chip;

  return (
    <motion.g
      initial={{ opacity: 0, y: 6, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: `${x}px ${y}px` }}>
      <rect
        x={x}
        y={y}
        width={width}
        height={isRelayed ? 40 : 28}
        rx='10'
        fill='rgba(8, 12, 28, 0.82)'
        stroke='rgba(255,255,255,0.14)'
      />
      {state.kind === 'typing' ? (
        <TypingDots x={x + 17} y={y + 14} />
      ) : (
        <>
          <circle
            cx={x + 13}
            cy={y + 14}
            r='4'
            fill={sender.dark}
            stroke={sender.light}
            strokeWidth='1'
          />
          <text
            x={x + 23}
            y={y + 18}
            fill='rgba(255,255,255,0.92)'
            fontSize='10.5'
            fontFamily={FONT}>
            {text}
          </text>
          {isRelayed && (
            <text
              x={x + 23}
              y={y + 32}
              fill='rgba(255,255,255,0.55)'
              fontSize='8.5'
              fontFamily={FONT}>
              via {sender.label}
            </text>
          )}
        </>
      )}
    </motion.g>
  );
}

function Comet({ d, color }: { d: string; color: string }) {
  return (
    <>
      {/* trail that lingers on the path */}
      <motion.path
        d={d}
        fill='none'
        stroke={color}
        strokeWidth='1.25'
        strokeLinecap='round'
        initial={{ pathLength: 0, opacity: 0.55 }}
        animate={{ pathLength: 1, opacity: [0.55, 0.55, 0] }}
        transition={{
          pathLength: { duration: 0.6, ease: [0.45, 0, 0.2, 1] },
          opacity: { duration: 1.6, times: [0, 0.5, 1] },
        }}
      />
      {/* the bright head */}
      <motion.path
        d={d}
        fill='none'
        stroke={color}
        strokeWidth='3'
        strokeLinecap='round'
        filter='url(#hv-glow)'
        initial={{ pathLength: 0.16, pathOffset: 0, opacity: 0 }}
        animate={{ pathOffset: 0.84, opacity: [0, 1, 1, 0] }}
        transition={{
          duration: 0.6,
          ease: [0.45, 0, 0.2, 1],
          opacity: { duration: 0.6, times: [0, 0.12, 0.8, 1] },
        }}
      />
    </>
  );
}

export function HeroVisual() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef);
  const reduceMotion = useReducedMotion();

  const [exchangeIndex, setExchangeIndex] = useState(0);
  const [step, setStep] = useState<Step | null>(null);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!isInView || reduceMotion) {
      return undefined;
    }

    const timers = TIMELINE.map(([s, at]) => setTimeout(() => setStep(s), at));
    timers.push(
      setTimeout(() => {
        setStep(null);
        setExchangeIndex((i) => (i + 1) % EXCHANGES.length);
        setCycle((c) => c + 1);
      }, EXCHANGE_MS),
    );

    return () => timers.forEach(clearTimeout);
  }, [isInView, reduceMotion, cycle]);

  const exchange = EXCHANGES[exchangeIndex];
  // Reduced motion: hold the delivered state of the first exchange.
  const current: Step | null = reduceMotion ? 'delivered' : step;
  const color = NODES[exchange.from].light;

  const chips: Partial<Record<NodeKey, ChipState>> = {};
  if (current === 'typing') {
    chips[exchange.from] = { kind: 'typing' };
  } else if (current) {
    chips[exchange.from] = { kind: 'message', from: exchange.from };
  }
  if (current === 'delivered') {
    exchange.to.forEach((k) => {
      chips[k] = { kind: 'message', from: exchange.from };
    });
  }

  const hubActive = current === 'hub' || current === 'outbound';

  return (
    <Box
      ref={containerRef}
      display={{ base: 'none', lg: 'flex' }}
      flexShrink={0}
      w='400px'
      h='340px'
      borderRadius='24px'
      border='1px solid rgba(255,255,255,0.13)'
      background='rgba(255,255,255,0.04)'
      backdropFilter='blur(32px) saturate(160%)'
      boxShadow='inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -1px 0 rgba(0,0,0,0.15), 0 40px 100px rgba(0,0,0,0.5)'
      alignItems='center'
      justifyContent='center'
      overflow='hidden'
      position='relative'>
      <svg
        width='400'
        height='340'
        viewBox='0 0 400 340'
        role='img'
        aria-label='A message sent in Pixel Art appears in Game Jam and Indie Devs through a shared Mocha room'>
        <defs>
          {Object.values(NODES).map((n) => (
            <radialGradient
              key={n.key}
              id={`hv-sphere-${n.key}`}
              cx='35%'
              cy='30%'
              r='75%'>
              <stop offset='0%' stopColor={n.light} />
              <stop offset='55%' stopColor={n.dark} />
              <stop offset='100%' stopColor='#070b18' />
            </radialGradient>
          ))}
          <radialGradient id='hv-hub' cx='40%' cy='35%' r='70%'>
            <stop offset='0%' stopColor='#2a3152' />
            <stop offset='100%' stopColor='#0a0e1f' />
          </radialGradient>
          <filter id='hv-glow' x='-50%' y='-50%' width='200%' height='200%'>
            <feGaussianBlur stdDeviation='3' result='blur' />
            <feMerge>
              <feMergeNode in='blur' />
              <feMergeNode in='SourceGraphic' />
            </feMerge>
          </filter>
        </defs>

        {/* Orbit the servers sit on */}
        <ellipse
          cx={HUB.x}
          cy={HUB.y}
          rx='150'
          ry='95'
          fill='none'
          stroke='rgba(255,255,255,0.09)'
          strokeDasharray='2 6'
        />

        {/* Resting routes */}
        {(Object.keys(INBOUND) as NodeKey[]).map((k) => (
          <path
            key={k}
            d={INBOUND[k]}
            fill='none'
            stroke='rgba(255,255,255,0.07)'
            strokeWidth='1'
          />
        ))}

        {/* Room label */}
        <g>
          <rect
            x='134'
            y='112'
            width='132'
            height='24'
            rx='12'
            fill='rgba(250,240,137,0.08)'
            stroke='rgba(250,240,137,0.28)'
          />
          <LinkIcon x={143} y={118} />
          <text
            x='160'
            y='128'
            fill={YELLOW}
            fontSize='10.5'
            fontWeight='600'
            fontFamily={FONT}>
            late-night-coffee
          </text>
        </g>

        {/* Message moving: into the room, then out to everyone else */}
        {current === 'inbound' && (
          <Comet key={`in-${cycle}`} d={INBOUND[exchange.from]} color={color} />
        )}
        {(current === 'outbound' || current === 'delivered') &&
          exchange.to.map((k) => (
            <Comet key={`out-${k}-${cycle}`} d={OUTBOUND[k]} color={color} />
          ))}

        {/* Room (Mocha) */}
        <AnimatePresence>
          {hubActive && (
            <motion.circle
              key={`pulse-${cycle}`}
              cx={HUB.x}
              cy={HUB.y}
              fill='none'
              stroke={color}
              strokeWidth='1.5'
              initial={{ r: 24, opacity: 0.8 }}
              animate={{ r: 46, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            />
          )}
        </AnimatePresence>
        <circle
          cx={HUB.x}
          cy={HUB.y}
          r='24'
          fill='url(#hv-hub)'
          stroke={hubActive ? color : 'rgba(255,255,255,0.18)'}
          strokeWidth='1.25'
          style={{ transition: 'stroke 0.4s ease' }}
        />
        <image
          href='/assets/images/logo-mocha-base.svg'
          x={HUB.x - 14}
          y={HUB.y - 14}
          width='28'
          height='28'
        />

        {/* Servers */}
        {Object.values(NODES).map((n) => {
          const received =
            current === 'delivered' && exchange.to.includes(n.key);
          return (
            <g key={n.key}>
              <circle
                cx={n.x}
                cy={n.y}
                r='27'
                fill='none'
                stroke={received ? color : 'transparent'}
                strokeOpacity={0.6}
                strokeWidth='1.25'
                style={{ transition: 'stroke 0.4s ease' }}
              />
              <circle
                cx={n.x}
                cy={n.y}
                r='22'
                fill={`url(#hv-sphere-${n.key})`}
              />
              <text
                x={n.x}
                y={n.y + 4}
                textAnchor='middle'
                fill='white'
                fontWeight='700'
                fontSize='11'
                fontFamily={FONT}>
                {n.key}
              </text>
              <text
                x={n.x}
                y={n.y + 42}
                textAnchor='middle'
                fill='rgba(255,255,255,0.62)'
                fontSize='10'
                fontFamily={FONT}>
                {n.label}
              </text>
            </g>
          );
        })}

        {/* Message chips */}
        <AnimatePresence>
          {(Object.keys(chips) as NodeKey[]).map((k) => {
            const state = chips[k] as ChipState;
            return (
              <Chip
                key={`${k}-${state.kind}-${exchangeIndex}-${cycle}`}
                node={NODES[k]}
                state={state}
                text={exchange.text}
              />
            );
          })}
        </AnimatePresence>
      </svg>
    </Box>
  );
}

export default HeroVisual;
