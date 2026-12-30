import React from 'react';

/**
 * Dynamic crisp isometric illustration matched to the selected parcel category!
 */
export function ParcelAssortmentArt({ category = 'tech', className = '' }) {
  if (category === 'docs') {
    return (
      <svg viewBox="0 0 360 215" fill="none" className={className} aria-label="Documents and envelopes">
        <ellipse cx="182" cy="154" rx="126" ry="38" fill="#F2DFD3" opacity="0.7" />
        {/* Large golden courier envelope */}
        <path d="M98 118 L192 70 L276 116 L182 164 Z" fill="#FDE19A" stroke="#3B312B" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M98 118 L182 164 L182 172 L98 126 Z" fill="#E6BE68" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M276 116 L182 164 L182 172 L276 124 Z" fill="#CFA34F" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        {/* Flap line */}
        <path d="M192 70 L184 124 L276 116" stroke="#3B312B" strokeWidth="1.4" opacity="0.55" />
        {/* White file folder peeking up */}
        <path d="M138 66 L204 34 L250 60 L184 92 Z" fill="#FFFFFF" stroke="#3B312B" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M138 66 L184 92 L184 124 L138 98 Z" fill="#F1F5F9" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M250 60 L184 92 L184 124 L250 92 Z" fill="#E2E8F0" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M162 66 L206 44" stroke="#FF5613" strokeWidth="4" strokeLinecap="round" />
        <path d="M174 72 L214 52" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M184 78 L218 61" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
        {/* Orange sealed stamp badge */}
        <circle cx="152" cy="138" r="14" fill="#FF5613" stroke="#3B312B" strokeWidth="1.5" />
        <path d="M146 138 L150 142 L158 133" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        {/* Small kraft folder box */}
        <path d="M74 128 L104 112 L134 128 L104 144 Z" fill="#F2CFA6" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M74 128 L104 144 L104 164 L74 148 Z" fill="#D9A875" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M134 128 L104 144 L104 164 L134 148 Z" fill="#C4905B" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />
        {/* Tiny orange mini seal */}
        <path d="M250 138 L272 126 L292 138 L270 150 Z" fill="#FF7B42" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M250 138 L270 150 L270 166 L250 154 Z" fill="#FF5613" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M292 138 L270 150 L270 166 L292 154 Z" fill="#D94207" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    );
  }

  if (category === 'food') {
    return (
      <svg viewBox="0 0 360 215" fill="none" className={className} aria-label="Food boxes and tiffin">
        <ellipse cx="180" cy="154" rx="126" ry="38" fill="#F2DFD3" opacity="0.7" />
        {/* Kraft food bag */}
        <path d="M108 74 L154 52 L196 74 L150 96 Z" fill="#F6D7B2" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M108 74 L150 96 L150 156 L108 134 Z" fill="#E3B17C" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M196 74 L150 96 L150 156 L196 134 Z" fill="#C9945E" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M132 62 C132 42 156 36 160 56" stroke="#3B312B" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        {/* Warm steam wisps */}
        <path d="M214 54 C208 42 222 36 218 24" stroke="#FF5613" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
        <path d="M236 60 C230 48 244 42 240 30" stroke="#FF5613" strokeWidth="2.4" strokeLinecap="round" opacity="0.6" />
        {/* Stacked orange & white tiffin box */}
        <path d="M180 100 L226 78 L272 100 L226 122 Z" fill="#FF7B42" stroke="#3B312B" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M180 100 L226 122 L226 142 L180 120 Z" fill="#FF5613" stroke="#3B312B" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M272 100 L226 122 L226 142 L272 120 Z" fill="#D94207" stroke="#3B312B" strokeWidth="1.7" strokeLinejoin="round" />
        {/* Lower white tiffin tier */}
        <path d="M180 120 L226 142 L226 164 L180 142 Z" fill="#FFFFFF" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M272 120 L226 142 L226 164 L272 142 Z" fill="#E2E8F0" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        {/* Cake / Meal flat box front-left */}
        <path d="M74 146 L118 124 L162 146 L118 168 Z" fill="#FFFDF9" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M74 146 L118 168 L118 182 L74 160 Z" fill="#FDE19A" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M162 146 L118 168 L118 182 L162 160 Z" fill="#E6BE68" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M98 134 L138 156" stroke="#FF5613" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (category === 'clothes') {
    return (
      <svg viewBox="0 0 360 215" fill="none" className={className} aria-label="Clothes and shopping bags">
        <ellipse cx="182" cy="154" rx="128" ry="38" fill="#F2DFD3" opacity="0.7" />
        {/* Tall orange shopping bag */}
        <path d="M116 64 L166 40 L212 64 L162 88 Z" fill="#FF8C5A" stroke="#3B312B" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M116 64 L162 88 L162 158 L116 134 Z" fill="#FF5613" stroke="#3B312B" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M212 64 L162 88 L162 158 L212 134 Z" fill="#D94207" stroke="#3B312B" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M142 54 C142 30 168 24 172 46" stroke="#3B312B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {/* Folded garment box right */}
        <path d="M188 122 L238 98 L286 122 L236 146 Z" fill="#FFFFFF" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M188 122 L236 146 L236 172 L188 148 Z" fill="#F1F5F9" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M286 122 L236 146 L236 172 L286 148 Z" fill="#CBD5E1" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M212 110 L262 134" stroke="#FF5613" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M212 134 L262 110" stroke="#FF5613" strokeWidth="4.5" strokeLinecap="round" />
        {/* Small white boutique bag front-left */}
        <path d="M76 128 L108 112 L140 128 L108 144 Z" fill="#FFFFFF" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M76 128 L108 144 L108 176 L76 160 Z" fill="#F8FAFC" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M140 128 L108 144 L108 176 L140 160 Z" fill="#E2E8F0" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    );
  }

  if (category === 'stock') {
    return (
      <svg viewBox="0 0 360 215" fill="none" className={className} aria-label="Wholesale cartons and shop stock">
        <ellipse cx="182" cy="156" rx="136" ry="42" fill="#F2DFD3" opacity="0.7" />
        {/* Wooden pallet */}
        <path d="M84 146 L186 94 L286 144 L184 196 Z" fill="#D9A875" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M84 146 L184 196 L184 202 L84 152 Z" fill="#B6804D" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M286 144 L184 196 L184 202 L286 150 Z" fill="#9A683A" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
        {/* Back cartons */}
        <path d="M110 92 L154 70 L198 92 L154 114 Z" fill="#F6D7B2" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M110 92 L154 114 L154 154 L110 132 Z" fill="#DFAB77" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M198 92 L154 114 L154 154 L198 132 Z" fill="#C48E58" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M190 98 L234 76 L274 96 L230 118 Z" fill="#F2CFA6" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M190 98 L230 118 L230 156 L190 136 Z" fill="#D9A875" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M274 96 L230 118 L230 156 L274 134 Z" fill="#C48E58" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        {/* Front big orange box */}
        <path d="M138 118 L182 96 L226 118 L182 140 Z" fill="#FF7B42" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M138 118 L182 140 L182 178 L138 156 Z" fill="#FF5613" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M226 118 L182 140 L182 178 L226 156 Z" fill="#D94207" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        {/* Top crown box */}
        <path d="M150 56 L186 38 L222 56 L186 74 Z" fill="#FAE0BF" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M150 56 L186 74 L186 106 L150 88 Z" fill="#E3B17C" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M222 56 L186 74 L186 106 L222 88 Z" fill="#CA945E" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M166 48 L204 67" stroke="#FF5613" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (category === 'shift') {
    return (
      <svg viewBox="0 0 360 215" fill="none" className={className} aria-label="Furniture and shifting cargo">
        <ellipse cx="182" cy="158" rx="134" ry="40" fill="#F2DFD3" opacity="0.7" />
        {/* Isometric Sofa */}
        <path d="M90 112 L172 70 L214 92 L132 134 Z" fill="#FF7B42" stroke="#3B312B" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M90 112 L132 134 L132 162 L90 140 Z" fill="#D94207" stroke="#3B312B" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M132 134 L214 92 L214 120 L132 162 Z" fill="#FF5613" stroke="#3B312B" strokeWidth="1.7" strokeLinejoin="round" />
        {/* Sofa backrest */}
        <path d="M90 80 L172 38 L188 46 L106 88 Z" fill="#FF9261" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M90 80 L106 88 L106 122 L90 112 Z" fill="#E34B0D" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M188 46 L106 88 L106 122 L188 80 Z" fill="#FF5613" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        {/* Moving carton beside sofa */}
        <path d="M214 122 L252 102 L290 122 L252 142 Z" fill="#F6D7B2" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M214 122 L252 142 L252 178 L214 158 Z" fill="#DFAB77" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M290 122 L252 142 L252 178 L290 158 Z" fill="#C48E58" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M232 112 L272 132" stroke="#FF5613" strokeWidth="3.5" strokeLinecap="round" />
        {/* Small cushion / box front */}
        <path d="M168 148 L194 134 L218 148 L192 162 Z" fill="#FFFFFF" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M168 148 L192 162 L192 178 L168 164 Z" fill="#E2E8F0" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M218 148 L192 162 L192 178 L218 164 Z" fill="#CBD5E1" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    );
  }

  // Default: 'tech' (Electronics & Gadgets — matches mockup exactly!)
  return (
    <svg
      viewBox="0 0 360 215"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Parcel boxes, laptop and courier envelope"
    >
      <ellipse cx="182" cy="148" rx="140" ry="44" fill="#F2DFD3" opacity="0.7" />
      <ellipse cx="138" cy="176" rx="44" ry="13" fill="#EBD3C4" opacity="0.85" />
      <ellipse cx="238" cy="164" rx="42" ry="12" fill="#EBD3C4" opacity="0.8" />

      {/* Back left kraft box */}
      <path d="M96 90 L134 70 L172 90 L134 110 Z" fill="#F2CFA6" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M96 90 L134 110 L134 148 L96 128 Z" fill="#D9A875" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M172 90 L134 110 L134 148 L172 128 Z" fill="#C4905B" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />

      {/* Back right kraft box */}
      <path d="M196 84 L232 66 L268 84 L232 102 Z" fill="#F3D2AA" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M196 84 L232 102 L232 140 L196 122 Z" fill="#DDA976" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M268 84 L232 102 L232 140 L268 122 Z" fill="#C28D59" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />

      {/* White gadget box */}
      <path d="M110 66 L136 52 L160 64 L134 78 Z" fill="#FFFFFF" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M110 66 L134 78 L134 90 L110 78 Z" fill="#E8ECEF" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M160 64 L134 78 L134 90 L160 76 Z" fill="#CBD5E1" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />

      {/* Center large shipping box */}
      <path d="M138 96 L184 72 L230 96 L184 120 Z" fill="#F6D7B2" stroke="#3B312B" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M138 96 L184 120 L184 166 L138 142 Z" fill="#DFAB77" stroke="#3B312B" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M230 96 L184 120 L184 166 L230 142 Z" fill="#C48E58" stroke="#3B312B" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M159 85 L207 109" stroke="#C98A4E" strokeWidth="9" strokeLinecap="butt" opacity="0.72" />
      <path d="M162 108 L184 120 L184 134 L162 122 Z" fill="#FFFDF9" stroke="#3B312B" strokeWidth="1.2" opacity="0.9" />

      {/* Top crown kraft box */}
      <path d="M156 54 L184 40 L212 54 L184 68 Z" fill="#FAE0BF" stroke="#3B312B" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M156 54 L184 68 L184 96 L156 82 Z" fill="#E3B17C" stroke="#3B312B" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M212 54 L184 68 L184 96 L212 82 Z" fill="#CA945E" stroke="#3B312B" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M168 48 L198 63" stroke="#FF5613" strokeWidth="4" strokeLinecap="round" opacity="0.85" />

      {/* Orange mini parcels */}
      <path d="M72 118 L92 108 L112 118 L92 128 Z" fill="#FF7B42" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M72 118 L92 128 L92 150 L72 140 Z" fill="#FF5613" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M112 118 L92 128 L92 150 L112 140 Z" fill="#D94207" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />

      <path d="M262 116 L280 107 L298 116 L280 125 Z" fill="#FF7B42" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M262 116 L280 125 L280 146 L262 137 Z" fill="#FF5613" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M298 116 L280 125 L280 146 L298 137 Z" fill="#D94207" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />

      {/* Open Dark-Slate Laptop */}
      <path d="M116 112 L152 94 L158 132 L122 150 Z" fill="#334155" stroke="#1E293B" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M121 115 L149 101 L154 130 L126 144 Z" fill="#94A3B8" />
      <path d="M125 117 L146 107 L149 124 L128 134 Z" fill="#E2E8F0" opacity="0.55" />
      <path d="M122 150 L158 132 L182 146 L146 164 Z" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M122 150 L146 164 L146 169 L122 155 Z" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M146 164 L182 146 L182 151 L146 169 Z" fill="#64748B" stroke="#1E293B" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M134 149 L154 139 L167 146 L147 156 Z" fill="#475569" opacity="0.7" />

      {/* White Smartphone Box */}
      <path d="M76 168 L108 152 L130 164 L98 180 Z" fill="#FFFFFF" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M76 168 L98 180 L98 189 L76 177 Z" fill="#E2E8F0" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M130 164 L98 180 L98 189 L130 173 Z" fill="#CBD5E1" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M88 167 L107 158 L119 164 L100 173 Z" fill="#1E293B" opacity="0.85" />

      {/* Golden-Yellow Padded Envelope */}
      <path d="M210 156 L254 134 L288 154 L244 176 Z" fill="#FDE19A" stroke="#3B312B" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M210 156 L244 176 L244 181 L210 161 Z" fill="#E6BE68" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M288 154 L244 176 L244 181 L288 159 Z" fill="#CFA34F" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M228 155 L247 146 L261 154 L242 163 Z" fill="#FFFFFF" stroke="#3B312B" strokeWidth="1.1" />
      <path d="M236 154 L248 148" stroke="#FF5613" strokeWidth="2.2" strokeLinecap="round" />

      {/* Orange Packing Tape Roll */}
      <path d="M168 184 L190 172 L198 179 L174 191 Z" fill="#F6D7B2" stroke="#3B312B" strokeWidth="1.2" opacity="0.9" />
      <ellipse cx="204" cy="166" rx="13" ry="15" transform="rotate(-18 204 166)" fill="#FF5613" stroke="#3B312B" strokeWidth="1.6" />
      <ellipse cx="198" cy="168" rx="7" ry="8.5" transform="rotate(-18 198 168)" fill="#FFF4EE" stroke="#3B312B" strokeWidth="1.5" />
    </svg>
  );
}

export function LoadSizeIcon({ type }) {
  if (type === 'small') {
    return (
      <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none">
        <path d="M8 29 L24 20 L38 28 L22 37 Z" fill="#FDE19A" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M22 21 L30 16 L40 22 L32 27 Z" fill="#F2CFA6" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M22 21 L32 27 L32 34 L22 28 Z" fill="#D9A875" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M40 22 L32 27 L32 34 L40 29 Z" fill="#C4905B" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === 'medium') {
    return (
      <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none">
        <path d="M10 18 L24 10 L38 18 L24 26 Z" fill="#F6D7B2" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M10 18 L24 26 L24 40 L10 32 Z" fill="#DFAB77" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M38 18 L24 26 L24 40 L38 32 Z" fill="#C48E58" stroke="#3B312B" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M17 14 L31 22" stroke="#FF5613" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
      </svg>
    );
  }
  if (type === 'large') {
    return (
      <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none">
        <path d="M8 22 L19 16 L30 22 L19 28 Z" fill="#F2CFA6" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M8 22 L19 28 L19 40 L8 34 Z" fill="#D9A875" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M30 22 L19 28 L19 40 L30 34 Z" fill="#C4905B" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M24 18 L34 12 L42 17 L32 23 Z" fill="#F1F5F9" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M24 18 L32 23 L32 37 L24 32 Z" fill="#E2E8F0" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M42 17 L32 23 L32 37 L42 31 Z" fill="#CBD5E1" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
        <circle cx="37" cy="28" r="3" fill="#64748B" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none">
      <path d="M6 26 L22 17 L36 25 L20 34 Z" fill="#FDE1C8" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M6 26 L20 34 L20 40 L6 32 Z" fill="#E8B98D" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M36 25 L20 34 L20 40 L36 31 Z" fill="#CFA072" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M12 18 L26 10 L38 17 L24 25 Z" fill="#FF7B42" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M12 18 L24 25 L24 31 L12 24 Z" fill="#FF5613" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M38 17 L24 25 L24 31 L38 23 Z" fill="#D94207" stroke="#3B312B" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}
