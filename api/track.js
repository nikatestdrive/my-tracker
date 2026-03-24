export default function handler(req, res) {
  // 1. Get headers (This contains the Android/Device info)
  const ua = req.headers['user-agent'];
  
  // 2. Log it (This shows up in your Vercel Dashboard)
  console.log("--- New Click ---");
  console.log("User-Agent:", ua);
  console.log("Time:", new Date().toISOString());

  // 3. Redirect the user immediately
  // Change the URL below to where you want the user to go
  res.redirect(302, 'https://google.com'); 
}