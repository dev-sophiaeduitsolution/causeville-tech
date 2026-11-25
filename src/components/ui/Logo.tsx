import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

/**
 * The official CauseVille Tech leaf mark.
 *
 * Vector reproduction of the supplied logo artwork: the outlines were traced
 * from the brand PNG (98-99% pixel agreement with the original) and the
 * gradients sampled from it, so this is the same mark — not a redesign.
 * Inline SVG keeps it crisp at every size with no extra network request.
 *
 * `idPrefix` must be unique per instance so the gradient IDs never collide
 * when the mark appears more than once on a page.
 */
export function LogoMark({
  className,
  idPrefix = "cv",
}: {
  className?: string;
  idPrefix?: string;
}) {
  const blueId = `${idPrefix}-leaf-blue`;
  const greenId = `${idPrefix}-leaf-green`;

  return (
    <svg
      viewBox="70 86 386 330"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id={blueId}
          gradientUnits="userSpaceOnUse"
          x1="445"
          y1="105"
          x2="195"
          y2="405"
        >
          <stop offset="0" stopColor="#0DB2FD" />
          <stop offset="0.1" stopColor="#119FFA" />
          <stop offset="0.2" stopColor="#1787FF" />
          <stop offset="0.3" stopColor="#196CFF" />
          <stop offset="0.4" stopColor="#1D55FE" />
          <stop offset="0.5" stopColor="#3347FE" />
          <stop offset="0.6" stopColor="#4E3FFC" />
          <stop offset="0.7" stopColor="#6B46FD" />
          <stop offset="0.8" stopColor="#8751FD" />
          <stop offset="0.9" stopColor="#A660FF" />
          <stop offset="1" stopColor="#B46CFF" />
        </linearGradient>
        <linearGradient
          id={greenId}
          gradientUnits="userSpaceOnUse"
          x1="85"
          y1="240"
          x2="180"
          y2="400"
        >
          <stop offset="0" stopColor="#2FE06A" />
          <stop offset="0.2" stopColor="#2CD161" />
          <stop offset="0.4" stopColor="#2BB654" />
          <stop offset="0.6" stopColor="#2B9647" />
          <stop offset="0.8" stopColor="#2A8240" />
          <stop offset="1" stopColor="#2B7B41" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${greenId})`}
        d="M78.9 229.3C85 228.4 100.5 228.4 111 229.8C121.5 231.2 132.8 234.3 142 237.5C151.2 240.8 158.5 244.3 166 249.4C173.5 254.5 183.2 263.1 187.2 268.2C191.1 273.3 190.4 272 189.7 280C189 288 184.5 304 183.1 316C181.6 328 180.8 337.7 181.1 352C181.3 366.3 184.4 392.6 184.6 402C184.8 411.3 185.8 407.9 182.4 408C178.9 408.1 172.7 406.3 164 402.5C155.3 398.7 139.4 391.2 130 385C120.6 378.9 114 372.3 107.7 365.6C101.4 358.9 96.8 352.9 92.2 345C87.6 337.1 83.1 326.7 80.1 318C77.1 309.3 75.6 304.8 74.4 293C73.3 281.2 73.2 256.6 73.3 247C73.3 237.4 73.6 238.1 74.6 235.2C75.5 232.2 72.9 230.2 78.9 229.3Z"
      />
      <path
        fill={`url(#${blueId})`}
        d="M436.5 89.4C448.7 88.3 443.9 89.8 446.3 91.8C448.7 93.7 449.7 90.8 450.8 101C451.9 111.2 453.4 136 453 153C452.5 170 449.7 190.3 447.9 203C446.1 215.7 445.1 219.5 442.2 229C439.3 238.5 437 247.2 430.5 260C424 272.8 413.1 292.8 403.2 306C393.3 319.2 382.7 329.6 371 339.4C359.3 349.2 345.5 358 333 364.7C320.5 371.4 313.7 374.2 296 379.8C278.3 385.5 244.3 393.3 227 398.5C209.7 403.6 199 409.4 192.2 410.7C185.4 412.1 187.9 413.7 186.3 406.5C184.6 399.4 182.4 384.6 182.3 368C182.1 351.4 183.9 322.4 185.5 307C187.1 291.6 188.5 286.4 191.7 275.7C194.9 265.1 200.2 253.3 204.8 243C209.3 232.7 213.8 223.2 219 214C224.2 204.8 226.8 199 236 188C245.2 177 264.2 157.3 274 148C283.8 138.7 287.3 137.2 295 132.2C302.7 127.1 311.5 122 320 117.7C328.5 113.4 337.2 109.5 346 106.3C354.8 103.1 357.9 101.2 373 98.4C388.1 95.6 424.2 90.5 436.5 89.4Z"
      />
    </svg>
  );
}

/**
 * Full horizontal lockup: mark + wordmark, matching the supplied artwork
 * (“CauseVille” in ink, “Tech” in a lighter grey).
 */
export function Logo({
  className,
  markClassName,
  idPrefix = "cv",
  showTagline = false,
}: {
  className?: string;
  markClassName?: string;
  idPrefix?: string;
  showTagline?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark
        idPrefix={idPrefix}
        className={cn("h-8 w-auto shrink-0", markClassName)}
      />
      <span className="flex flex-col leading-none">
        <span className="text-[1.0625rem] font-bold tracking-[-0.03em] text-ink sm:text-lg">
          CauseVille<span className="font-semibold text-muted-soft"> Tech</span>
        </span>
        {showTagline ? (
          <span className="mt-1 text-[0.6875rem] font-medium tracking-[0.06em] text-muted-soft">
            {siteConfig.tagline}
          </span>
        ) : null}
      </span>
    </span>
  );
}
