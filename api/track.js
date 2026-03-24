export default function handler(req, res) {
  // 1. Get Device Info
  const ua = req.headers['user-agent'] || "Unknown";

  // 2. Get IP and Location (Vercel-specific headers)
  const ip = req.headers['x-forwarded-for'] || "Unknown";
  const country = req.headers['x-vercel-ip-country'] || "Unknown";
  const city = req.headers['x-vercel-ip-city'] || "Unknown";
  const region = req.headers['x-vercel-ip-country-region'] || "Unknown";
  const lat = req.headers['x-vercel-ip-latitude'] || "Unknown";
  const lon = req.headers['x-vercel-ip-longitude'] || "Unknown";

  // 3. Log everything to your Vercel Dashboard
  console.log(`--- NEW TRACKING ENTRY ---`);
  console.log(`IP: ${ip}`);
  console.log(`Location: ${city}, ${region}, ${country} (${lat}, ${lon})`);
  console.log(`Device: ${ua}`);

  // 4. Redirect
  res.redirect(302, 'https://gorgia.ge');
}