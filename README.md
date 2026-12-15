# Dust Busst — Static Website

Professional housekeeping & facility management website for **Dust Busst LLP**, Bengaluru.

## Local Preview

Open `index.html` in a browser, or use a local server:

```bash
npx serve .
# or
python -m http.server 8000
```

Then visit `http://localhost:8000` (or the port `serve` prints).

## Pages

- `index.html` — Home (hero, statement, work, videos, pricing teaser)
- `pricing.html` — Package cards, room jobs, mini services
- `about.html` — Crew, process, clips
- `services.html` — Deep clean, offices, upholstery, on-demand
- `contact.html` — WhatsApp enquiry form, map
- `faq.html` — Accordion

## Tech

- Pure HTML + Tailwind CSS (CDN) + vanilla JS
- GSAP + ScrollTrigger (CDN) for scroll chapters
- No build step, no npm required
- Inter + Instrument Serif (Google Fonts)
- Client photos in `images/`, work clips in `videos/`

## Deploy to GitHub Pages

1. Push this folder to the `main` branch
2. Go to **Settings > Pages** > Source: `main` branch, root `/`
3. Site is served at `https://dustbusst.com` (`CNAME` is set)

## Connect dustbusst.com Domain

1. The `CNAME` file is already set to `dustbusst.com`
2. In your domain registrar's DNS settings, add:

   | Type  | Name | Value                       |
   |-------|------|-----------------------------|
   | A     | @    | 185.199.108.153             |
   | A     | @    | 185.199.109.153             |
   | A     | @    | 185.199.110.153             |
   | A     | @    | 185.199.111.153             |
   | CNAME | www  | `<username>.github.io`      |

3. In GitHub repo **Settings > Pages**, enter `dustbusst.com` as the custom domain
4. Check **Enforce HTTPS**

DNS changes may take up to 24 hours to propagate.

## Swapping the Logo

The site uses a text-based "DB" + "DUST BUSST" mark. To use an image logo:

1. Add your logo to `images/logo.png` (or .svg)
2. In each HTML file, replace the `<a>` inside `<nav>` that contains the text logo with:
   ```html
   <a href="index.html"><img src="images/logo.png" alt="Dust Busst" class="h-10"></a>
   ```
3. Do the same for the footer brand block

## Contact Details

- Phone: 9986034680 / 7411212510
- WhatsApp: 7411212510
- Email: dustbusst@gmail.com
- Location: Bengaluru, Karnataka (HSR Layout, Koramangala, Hulimavu)
