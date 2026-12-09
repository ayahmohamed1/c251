/**
 * ─────────────────────────────────────────────────────────────
 *  WEDDING INVITATION — SITE CONFIG
 * ─────────────────────────────────────────────────────────────
 *  Every piece of client-specific content lives in this single
 *  file. To re-skin this template for a new couple, you should
 *  only ever need to edit the values below — no component code
 *  needs to change.
 *
 *  Place the photo and song in `public/assets/`; update asset paths
 *  here when needed.
 * ─────────────────────────────────────────────────────────────
 */

const config = {
  // ── Couple ──────────────────────────────────────────────
  couple: {
    brideFirstName: 'Jasmine',
    brideFullName: 'Jasmine',
    groomFirstName: 'Mohamed',
    groomFullName: 'Mohamed',
    // Shown inside the wax seal on the envelope, e.g. "Z & A"
    initials: 'M & J',
    // Small monogram glyph shown above the initials (optional, keep short)
    monogram: '❦',
  },

  // ── Event ───────────────────────────────────────────────
  event: {
    eyebrow: 'Together with our families',
    // ISO date used by the countdown + calendar — keep the time zone in mind
    weddingDateISO: '2027-01-08T19:00:00',
    // Human-friendly strings shown around the site
    dayLabel: 'Friday',
    dateLabel: '8 January 2027',
    timeLabel: '7:00 PM',
    occasion: 'Together with our families, we invite you to celebrate our wedding',
    blessing: 'A celebration of love and a lifetime together',
    // Shown on the envelope's reveal card
    badge: 'Wedding Invitation',
    announcement: 'Together with our families, we invite you to celebrate our wedding',
    childrenNotice:
      'To help everyone enjoy the celebration, we kindly request an adults-only gathering. Thank you for understanding.',
  },

  // ── Couple photo ────────────────────────────────────────
  couplePhoto: {
    src: '/assets/pic.jpg',
    title: 'US',
  },

  // ── Envelope artwork ────────────────────────────────────
  // Drop your high-quality 3D-rendered PNGs (transparent where needed)
  // into /public/assets and point these at them. Nothing else in
  // Envelope.jsx needs to change when you swap art direction.
  envelopeAssets: {
    // Full-bleed embossed floral / pearlescent backdrop behind everything
    backgroundTexture: '/assets/bg-texture.jpg',
    // The open envelope's inside/back panel (sits behind the card)
    envelopeBack: '/assets/envelope-back.png',
    // Transparent PNG of the bottom pocket — sits ON TOP of the card
    // to hide its lower half while the card is tucked inside
    envelopePocket: '/assets/envelope-pocket.png',
    // Transparent PNG of the top flap — this is the piece Framer Motion
    // rotates open. Art should be drawn as if hinged at its top edge.
    envelopeFlap: '/assets/envelope-flap.png',
    // Realistic wax seal, couple's initials are overlaid on top of this
    waxSeal: '/assets/wax-seal.png',
  },

  // ── Venue ───────────────────────────────────────────────
  venue: {
    name: 'Republican Guards Club',
    addressLine1: 'Kindly join us at Gardenia Hall, located on the 2nd floor.🤍',
    addressLine2: '',
    // Google Maps search link for the venue
    mapLinkUrl: 'https://maps.app.goo.gl/HAmAghbh7G6JfqGk9?g_st=aw',
  },

  // ── Program (optional — shown if provided) ─────────────
  schedule: [],

  // ── Branding footer (agency credit — optional) ─────────
  studio: {
    name: 'Moment Maker',
    tagline: 'Crafting moments worth remembering',
  },

  // ── Music ───────────────────────────────────────────────
  music: {
    // Place song.mp3 in /public/assets
    src: '/assets/song.mp3',
    title: 'Our Song',
    // Starts automatically the moment the envelope seal is clicked
    autoplayOnOpen: true,
    loop: true,
    defaultVolume: 0.5,
  },

  // ── RSVP (optional link/button — wire up to your own form/service) ──
  rsvp: {
    enabled: true,
    label: 'RSVP',
    href: 'mailto:rsvp@example.com?subject=Wedding%20RSVP',
  },
}

export default config
