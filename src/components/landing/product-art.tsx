import { useId } from "react";
export function ProductArt({ type }: { type: number }) {
  const id = useId();
  const metal = `url(#${id})`;
  return (
    <svg viewBox="0 0 180 150" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2=".8">
          <stop stopColor="var(--steel)" />
          <stop offset=".2" stopColor="var(--paper)" />
          <stop offset=".42" stopColor="var(--paper-muted)" />
          <stop offset=".58" stopColor="var(--paper)" />
          <stop offset="1" stopColor="var(--steel)" />
        </linearGradient>
      </defs>
      {type === 0 ? (
        <g fill={metal} stroke="var(--steel)">
          <path d="M35 125V57q0-25 25-25h55v25H67q-7 0-7 8v60z" />
          <path d="M83 125V84q0-12 12-12h48v22h-36v31z" />
          <ellipse cx="46" cy="125" rx="12" ry="5" />
          <ellipse cx="95" cy="125" rx="12" ry="5" />
        </g>
      ) : type === 1 ? (
        <g fill={metal} stroke="var(--steel)">
          <path d="M36 115V74q0-27 27-27h48v30H72q-7 0-7 7v31z" />
          <path d="M100 117V95h39v22z" />
          <rect x="105" y="39" width="10" height="44" rx="2" />
          <path d="M30 107h39v13H30z" />
          <ellipse cx="124" cy="105" rx="16" ry="6" />
          <path d="M72 27h39v15H72z" />
        </g>
      ) : type === 2 ? (
        <g fill={metal} stroke="var(--steel)">
          <path d="M86 124V70q0-35 34-35h30v13h-27q-19 0-19 22v54z" />
          <rect x="75" y="118" width="42" height="9" rx="3" />
          <path d="M95 68V50l-18-7v-7l27 5v27z" />
          <rect x="143" y="39" width="13" height="14" rx="3" />
        </g>
      ) : type === 3 ? (
        <g fill={metal} stroke="var(--steel)">
          <rect x="39" y="27" width="52" height="43" rx="7" />
          <path d="M48 65h68q0 32-40 39l-6 22H43l7-39z" />
          <ellipse cx="80" cy="68" rx="39" ry="12" />
          <ellipse cx="80" cy="68" rx="29" ry="7" fill="var(--paper-muted)" />
        </g>
      ) : type === 4 ? (
        <g fill={metal} stroke="var(--steel)">
          <path d="M22 68h135l-17 48H39z" />
          <rect x="18" y="62" width="144" height="10" rx="5" />
          <path d="M139 62V31q0-13-13-13h-12v9h9q7 0 7 7v28" fill="none" strokeWidth="8" />
          <path d="M48 116v12m82-12v12" strokeWidth="7" />
        </g>
      ) : type === 5 ? (
        <g fill={metal} stroke="var(--steel)">
          {Array.from({ length: 7 }, (_, i) => (
            <rect key={i} x={30 + i * 17} y="42" width="13" height="80" rx="6" />
          ))}
          <path d="M29 55h120M29 108h120" strokeWidth="7" />
          <path d="M150 62h13v13" fill="none" strokeWidth="7" />
        </g>
      ) : type === 6 ? (
        <g fill={metal} stroke="var(--steel)">
          <rect x="56" y="36" width="56" height="22" rx="5" />
          <path d="M62 57h44l-4 69H67z" />
          <path d="M45 47H28m85 0h20" strokeWidth="13" />
          <path d="M75 64v51m15-51v51" stroke="var(--aqua)" strokeWidth="3" />
        </g>
      ) : type === 7 ? (
        <g fill={metal} stroke="var(--steel)">
          <path d="M45 123V62q0-26 28-26h71v30H82q-9 0-9 9v48z" />
          <path d="M38 112h40v15H38zM134 29h15v45h-15z" />
          <ellipse cx="144" cy="51" rx="6" ry="18" fill="var(--paper-muted)" />
        </g>
      ) : (
        <g fill={metal} stroke="var(--steel)">
          <path d="M43 119l47-63-7-25 12-15 3 22 14 5 16-17 1 22-19 16-49 66z" />
          <path d="M92 120l21-37 18 11-20 35z" />
          <path d="M115 82l16-28 8 5-14 30z" />
        </g>
      )}
    </svg>
  );
}
