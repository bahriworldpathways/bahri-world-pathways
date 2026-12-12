BAHRI WORLD PATHWAYS — COMPACT MOBILE CHATBOT DEPLOYMENT

This package updates the supplied website ZIP. It preserves the existing
Botpress Vdk Edge embed, bot ID, WhatsApp link, and website pages.

WHAT CHANGED
- Mobile chatbot panel: compact, target maximum 72vh / 620px high and
  maximum 380px wide, with margins from the screen edges.
- Mobile Botpress launcher: bottom-right.
- WhatsApp floating button: bottom-left.
- Desktop layout: unchanged.
- No Botpress bot settings or WhatsApp destination changed.

DEPLOYMENT
1. Extract this ZIP on your computer.
2. Open Cloudflare Dashboard > Workers & Pages.
3. Open the existing Pages project for bahriworldpathways.com.
4. Upload/deploy the CONTENTS of the extracted folder (index.html is at root).
5. After deployment, open https://bahriworldpathways.com on your phone.
6. Test in an Incognito/private tab, or clear the browser cache.

TEST
- Before opening the bot: WhatsApp should be bottom-left and AI launcher bottom-right.
- Open the AI bot: the panel should remain within the mobile viewport and leave
  some website visible around it.
- Close the bot: both floating buttons should remain visible.
- Tap WhatsApp and confirm it opens +91 78128 00007.

TECHNICAL NOTE
The mobile override targets Botpress's documented .bpWebchat and .bpFabWrapper
CSS hooks. The supplied embed is Vdk Edge Webchat; if its runtime uses different
internal selectors, this CSS may not control its panel dimensions. In that case,
send a fresh mobile screenshot after deployment and we can refine the selector.

PRIVACY POLICY UPDATE — 11 DECEMBER 2026
The legal/privacy-policy.html page now explains the personal information (PII) that may be provided through enquiries and Smart Planning Tools, the WhatsApp hand-off workflow, Botpress chatbot processing, Google Analytics 4, the Cloudflare visit counter, third-party providers, retention, security and privacy requests. Review this policy against your actual operating practices and any provider settings before deployment. This website package does not add a consent-management banner or a backend data store.
