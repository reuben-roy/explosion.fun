'use client';

import { useEffect, useRef, useState } from 'react';
import { duel } from './duel';
import styles from './FencingScene.module.css';

const ink = '#101013';
const paper = '#fbfbf8';

const guard = duel[0].left;
const timing = {
  dur: '5s',
  repeatCount: 'indefinite',
  keyTimes: duel.map(({ at }) => at / 100).join(';'),
};

function Fencer({ right = false, moving = false }) {
  const poses = duel.map((frame) => (right ? frame.right : frame.left));
  const body = poses.map((p) => p.body).join(';');
  const accent = right ? '#45ebd1' : '#ff722d';
  return (
    <g
      transform={right ? 'translate(240 0) scale(-1 1)' : undefined}
      stroke={ink}
      strokeLinejoin="round"
    >
      <g fill="none" strokeLinecap="round">
        {[ink, paper].map((stroke) => (
          <path key={stroke} d={guard.body} stroke={stroke} strokeWidth={stroke === ink ? 7 : 3}>
            {moving && <animate attributeName="d" values={body} {...timing} />}
          </path>
        ))}
      </g>
      <g transform={`translate(${guard.head})`} strokeWidth="2.5">
        {moving && (
          <animateTransform
            attributeName="transform"
            type="translate"
            values={poses.map((p) => p.head).join(';')}
            {...timing}
          />
        )}
        <path fill={accent} d="M-6 -4L-20 -7L-16 -2L-19 2L-6 0Z" />
        <path fill={paper} d="M-9 -6H-6V-9H6V-6H9V6H6V9H-6V6H-9Z" />
        <path fill={accent} d="M-10 -6H10V-2H-10Z" strokeWidth="1.6" />
        <path d="M1 0v4M6 0v4" />
      </g>
      <g transform={`translate(${guard.grip})`}>
        {moving && (
          <animateTransform
            attributeName="transform"
            type="translate"
            values={poses.map((p) => p.grip.join(' ')).join(';')}
            {...timing}
          />
        )}
        <g transform={`rotate(${guard.angle})`} strokeWidth="2">
          {moving && (
            <animateTransform
              attributeName="transform"
              type="rotate"
              values={poses.map((p) => p.angle).join(';')}
              {...timing}
            />
          )}
          <path fill={paper} d="M-5 -2H42L48 0L42 2H-5Z" />
          <path fill={accent} d="M2 -6h4V6H2Z" />
          <circle r="3.5" fill={paper} />
        </g>
      </g>
    </g>
  );
}

function Spark({ at = 0, x = 0, y = 0 }) {
  const keyTimes = [0, at - 0.1, at, at + 1, at + 3, 100].map((t) => t / 100).join(';');
  return (
    <g transform={`translate(${x} ${y})`}>
      <g opacity="0">
        <animate {...timing} attributeName="opacity" keyTimes={keyTimes} values="0;0;1;1;0;0" />
        <animateTransform
          {...timing}
          attributeName="transform"
          type="scale"
          keyTimes={keyTimes}
          values="0;0;1;1.25;1.6;0"
        />
        <path fill="#ffaf01" d="M0 -13L3 -3L11 -6L5 0L9 7L2 4L-2 12L-4 3L-12 2L-4 -2L-8 -8L-2 -5Z" />
        <path fill={paper} d="M0 -8L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z" />
      </g>
    </g>
  );
}

export default function FencingScene({ className = '' }) {
  const scene = useRef(null);
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    if (!scene.current) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const update = () => setMoving(visible && !motion.matches);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(scene.current);
    motion.addEventListener('change', update);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', update);
    };
  }, []);

  return (
    <svg
      ref={scene}
      className={`${styles.scene} ${className}`.trim()}
      viewBox="0 0 240 100"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M14 92H226" stroke={ink} strokeWidth="3" />
      <path d="M14 90H226" stroke={paper} strokeWidth="2" />
      <Fencer moving={moving} />
      <Fencer right moving={moving} />
      {moving &&
        duel.map(({ at, spark: [x, y] }) => (x ? <Spark key={at} at={at} x={x} y={y} /> : null))}
    </svg>
  );
}
