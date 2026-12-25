/**
 * Global clip-path definition for the 5-cusp scalloped mehrab arch.
 * Path is traced from the Figma "1px Inset Double Hairline Mehrab Borders"
 * vector (672.66 × 420.41), normalised to objectBoundingBox units.
 */
export function MehrabClipDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute" focusable="false">
      <defs>
        <clipPath id="vn-mehrab-clip" clipPathUnits="objectBoundingBox">
          <path
            transform="scale(0.00148659 0.00237863)"
            d="M3.3633 418.308V190.236C19.0587 158.705 47.0862 139.436 87.4458 132.429C109.868 101.599 144.622 83.3813 191.708 77.7759C232.068 51.1499 280.275 29.4287 336.33 12.6123C392.385 29.4287 440.592 51.1499 480.952 77.7759C528.038 83.3813 562.792 101.599 585.214 132.429C625.574 139.436 653.601 158.705 669.297 190.236V418.308H3.3633Z"
          />
        </clipPath>
      </defs>
    </svg>
  );
}
