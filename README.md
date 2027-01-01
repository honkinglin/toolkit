# Toolkit

66 developer tools for encoding, formatting, generating and debugging, in English and Chinese. Every tool runs in the browser; the site has no backend and sends nothing you enter to a server.

## Development

Requires Node.js 20 or later.

```bash
npm install
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server on port 3000 |
| `npm run build` | Create a production build |
| `npm test` | Run the unit tests |
| `npm run typecheck` | Check types |
| `npm run lint` | Run ESLint |

Set `NEXT_PUBLIC_SITE_URL` when building for your own domain. Canonical links, the sitemap and `robots.txt` use it.

## Structure

| Path | Contents |
| --- | --- |
| `lib/tools.ts` | The tool registry. Home page, sidebar, search, metadata and sitemap read from it |
| `app/[locale]/<tool>/` | One route per tool: `page.tsx` for the interface, `layout.tsx` for metadata |
| `lib/` | Tool logic, independent of React |
| `components/layout/` | Application shell, home page and the frame around each tool |
| `components/tools/` | Interfaces shared by several tools |
| `components/ui/` | shadcn/ui components |
| `locales/` | English and Chinese messages |
| `tests/` | Unit tests, including checks that the registry, routes and translations agree |

## Adding a tool

1. Add an entry to `tools` in `lib/tools.ts`.
2. Add its title and description under `home.tools` in `locales/en/home.json` and `locales/zh/home.json`.
3. Put the logic in `lib/<tool>.ts` with tests in `tests/`.
4. Create `app/[locale]/<tool>/page.tsx`, with the interface inside `<ToolLayout>`.
5. Create `app/[locale]/<tool>/layout.tsx` by copying one from another tool and changing the id.

`npm test` fails if any of steps 1, 2, 4 or 5 is missing. Use `Link` and `useRouter` from `@/i18n/navigation`, not from Next.js, so that links keep the current language.

See [ROADMAP.md](ROADMAP.md) for what is planned.

## Tools

### Crypto & Security

- **Bcrypt**: Hash and compare text strings using bcrypt. Bcrypt is a password hashing function based on the Blowfish cipher...
- **Hash Text**: Hash text strings using desired functions: MD5, SHA1, SHA256, SHA224, SHA512...
- **BIP39 Passphrase Generator**: Generate BIP39 passphrase from existing or random mnemonic, or get mnemonic from passphrase.
- **Encrypt/Decrypt Text**: Encrypt and decrypt text plaintext using encryption algorithms like AES, TripleDES, Rabbit or RC4.
- **HMAC Generator**: Compute hash-based message authentication code (HMAC) with secret key and hash-based algorithm.
- **OTP Code Generator**: Generate Time-based One-Time Password (TOTP) codes for two-factor authentication.
- **Password Strength Analyzer**: Discover the strength of your password with this password strength analyzer and crack time estimation tool.
- **RSA Key Pair Generator**: Generate new random RSA private and public key pem certificates.

### Generators

- **Token Generator**: Generate random strings with characters of your choice, uppercase or lowercase letters, numbers and/or symbols.
- **ULID Generator**: Generate random Universally Unique Lexicographically Sortable Identifiers (ULID)
- **UUID Generator**: Generate v1, v3, v4 and v5 universally unique identifiers in bulk.

### Encoding & Conversion

- **Base64 String Encode/Decode**: Encode and decode Base64 strings, supporting standard and URL-safe encoding.
- **Base64 File Converter**: Convert files to Base64 encoded strings and decode Base64 strings back to files.
- **Date Time Converter**: Convert between different date and time formats, including Unix timestamps.
- **Integer Base Converter**: Convert numbers between different bases: binary, octal, decimal, hexadecimal.
- **Roman Numeral Converter**: Convert between Arabic numbers and Roman numerals.
- **Text to ASCII Binary**: Convert text to ASCII codes and binary representation.
- **Text to Unicode**: Convert text to Unicode code points and escape sequences.

### Data Formats

- **JSON Diff**: Compare two JSON objects and get the differences between them.
- **JSON to YAML**: Convert JSON data to YAML format with proper indentation and structure.
- **JSON Beautify & Format**: Format and beautify JSON data with proper indentation and syntax highlighting.
- **JSON Compress**: Compress and minify JSON data by removing whitespace and formatting.
- **JSON to CSV**: Convert an array of JSON objects to CSV.
- **JSON to TOML**: Convert JSON data to TOML (Tom's Obvious, Minimal Language) format.
- **JSON to XML**: Convert JSON data to XML format with proper structure and formatting.
- **Markdown to HTML**: Convert Markdown text to HTML with syntax highlighting and formatting.
- **SQL Beautify & Format**: Format and beautify SQL queries with proper indentation and syntax highlighting.
- **TOML to JSON**: Convert TOML (Tom's Obvious, Minimal Language) data to JSON format.
- **TOML to YAML**: Convert TOML data to YAML format with proper structure.
- **XML to JSON**: Convert XML data to JSON format with proper structure preservation.
- **YAML to JSON**: Convert YAML data to JSON format with validation and error checking.
- **YAML to TOML**: Convert YAML data to TOML format with proper syntax conversion.

### Text

- **Case Converter**: Convert text between different case formats: camelCase, PascalCase, snake_case, kebab-case, etc.
- **IBAN Validator & Parser**: Validate and parse International Bank Account Numbers (IBAN) with detailed information.
- **List Converter**: Convert between different list formats: arrays, comma-separated, newline-separated.
- **Phone Parser & Formatter**: Parse and format phone numbers with international number format validation.
- **Text Statistics**: Analyze text content with detailed statistics including character, word, and line counts.
- **Text to NATO Alphabet**: Convert text to NATO phonetic alphabet for clear communication.

### Web & Development

- **URL Encoder/Decoder**: Encode and decode URLs and URL components for safe transmission.
- **Basic Auth Generator**: Generate HTTP basic authentication header from username and password.
- **Chmod Calculator**: Calculate and convert Unix file permissions between octal, symbolic, and human-readable formats.
- **Crontab Expression Generator**: Generate and validate cron expressions for scheduled tasks with visual interface.
- **Device Info**: Get information about your device, browser, screen resolution, and more.
- **HTML Entities**: Encode and decode HTML entities for safe display of special characters in HTML.
- **HTML WYSIWYG Editor**: Rich text editor for creating and editing HTML content with visual interface.
- **HTTP Status Codes**: List of all HTTP statuses their meaning and description.
- **JWT Parser**: Parse and decode JSON Web Tokens (JWT) to view headers, payload, and signature.
- **Keycode Info**: Get JavaScript keycode and key information by pressing any key on your keyboard.
- **MIME Types**: Find MIME types for file extensions and file extensions for MIME types.
- **Open Graph Generator**: Generate Open Graph meta tags for improved social media sharing and SEO.
- **URL Parser**: Parse URLs and extract components: protocol, host, path, query parameters.
- **User Agent Parser**: Parse and analyze user agent strings, extracting browser, engine, OS, CPU, and device information.

### Network

- **IPv4 Address Converter**: Convert IPv4 addresses between different formats: decimal, binary, and hexadecimal.
- **IPv4 Network Calculator**: Calculate network information from IPv4 address and CIDR notation including subnet details.
- **IPv4 Range Expander**: Find the CIDR block that covers a start and end address.
- **IPv6 ULA Generator**: Generate IPv6 Unique Local Addresses (ULA) with customizable prefixes and settings.
- **MAC Address Generator**: Generate random MAC addresses with customizable vendor prefixes and formats.
- **MAC Address Lookup**: Look up MAC address vendor information and manufacturer details.

### Design & Images

- **Color Picker**: Select colors and convert between different color formats: HEX, RGB, HSL, HSV.
- **QR Code Generator**: Generate QR codes for text, URLs, and other data with customizable options.
- **SVG Placeholder Generator**: Generate customizable SVG placeholder images with various sizes and colors.
- **WiFi QR Code Generator**: Generate QR codes for WiFi network credentials for easy sharing.

### Math & Time

- **Chronometer**: Precise stopwatch and timer tool with support for multiple concurrent timers.
- **ETA Calculator**: Calculate estimated time of arrival or completion based on current progress and speed.
- **Math Evaluator**: Calculate complex mathematical expressions with support for various functions and operations.
- **Temperature Converter**: Convert between temperature units including Celsius, Fahrenheit, and Kelvin.

## License

See [LICENSE](LICENSE).
