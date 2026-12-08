# Curevanta Lifescience Private Limited website

React + Vite corporate website starter based on the company-supplied product catalogue and proposed main objects.

## Included
- Clean White & Emerald visual theme
- Responsive navigation and homepage sections
- Product catalogue with 4 APIs and 19 pharmaceutical intermediates
- Product category filters and product search
- Product detail modal with CAS number where supplied
- Product-specific enquiry prefill
- Contact details from the supplied catalogue
- Web3Forms integration placeholder

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Activate email enquiries with Web3Forms
1. Open https://web3forms.com/ and create a form using `curevantalifescience@gmail.com` as the receiving email.
2. Verify that email address and copy the Access Key Web3Forms gives you.
3. In the project root, create a file named `.env` (same folder as `package.json`).
4. Add this line, replacing the example value with your real key:
   ```env
   VITE_WEB3FORMS_ACCESS_KEY=PASTE_YOUR_ACCESS_KEY_HERE
   ```
5. Save the file and restart Vite (`Ctrl+C`, then `npm run dev`). Vite only loads environment variables when it starts.
6. Submit a test enquiry and check the inbox/spam folder of `curevantalifescience@gmail.com`.
7. Before deployment, add the same variable in your hosting provider's environment-variable settings and rebuild/redeploy.

`.env` is excluded by `.gitignore`, so do not commit it to GitHub. Web3Forms access keys are designed for browser-side form use; they are public-facing keys, not private server secrets. The receiving email is determined by the address verified when the access key is created. The form includes a honeypot field and displays success/error states. Until a real key is configured, it shows a setup message rather than pretending an email was sent.

## Important content notes
- Product names and CAS numbers are based on the supplied two-page PDF catalogue. The CAS value for 2-Hydroxy-5-nitrobenzoic acid is reproduced as printed in the source catalogue.
- Product artwork is an original CSS illustration for presentation only, not an actual photograph or a claim about the physical appearance of a supplied product.
- No factory, certification, regulatory approval, address, leadership, or operational capability claims have been invented. Proposed business activities are labelled as proposed scope.
- Confirm all legal/company information and product specifications before publishing.
