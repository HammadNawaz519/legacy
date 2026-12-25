/* Company wordmark glyph: a square with a notch cut into its top edge —
   the company's product, distilled to one mark. */
export default function Glyph({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path
        d="M4 12a4 4 0 0 1 4-4h5v3h6v-3h5a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"
        fill="currentColor"
      />
      <rect x="13" y="9.5" width="6" height="1.5" fill="var(--accent, #ff4d00)" />
    </svg>
  );
}
