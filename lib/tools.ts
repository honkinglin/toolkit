import {
  Archive,
  ArrowLeftRight,
  Binary,
  Braces,
  Calculator,
  ChartNoAxesColumn,
  Clock,
  Code,
  Code2,
  CreditCard,
  Crown,
  Database,
  Edit,
  Expand,
  File,
  FileCode2,
  FileCog,
  FileDown,
  FileJson,
  FileLock2,
  FileText,
  FileType,
  Fingerprint,
  GitCompare,
  Globe,
  Hash,
  Image,
  Key,
  Keyboard,
  Languages,
  Link,
  Link2,
  List,
  Lock,
  MessageSquare,
  Network,
  Palette,
  Phone,
  QrCode,
  Radio,
  Search,
  Shield,
  Shuffle,
  Smartphone,
  Snowflake,
  Table,
  Target,
  Thermometer,
  Timer,
  Type,
  UserCheck,
  Users,
  WalletCards,
  Wifi,
  type LucideIcon,
} from 'lucide-react';

/** Display order of categories on the home page and in the sidebar. */
export const categories = [
  { id: 'crypto', icon: Shield },
  { id: 'generator', icon: Shuffle },
  { id: 'converter', icon: ArrowLeftRight },
  { id: 'format', icon: Braces },
  { id: 'text', icon: Type },
  { id: 'web', icon: Globe },
  { id: 'network', icon: Network },
  { id: 'design', icon: Palette },
  { id: 'math', icon: Calculator },
] as const satisfies readonly { id: string; icon: LucideIcon }[];

export type CategoryId = (typeof categories)[number]['id'];

interface ToolDefinition {
  /** Route segment, and the key of the title and description in locales/<locale>/home.json. */
  id: string;
  icon: LucideIcon;
  category: CategoryId;
  featured?: boolean;
  /** Extra search terms that do not appear in the title or description. */
  keywords?: string;
}

/**
 * The only list of tools. The home page, sidebar, search, page metadata and sitemap all read it.
 * tests/tools.test.ts checks it against the routes and translations.
 */
export const tools = [
  { id: 'bcrypt', icon: Shield, category: 'crypto', featured: true },
  {
    id: 'hash-text',
    icon: Hash,
    category: 'crypto',
    featured: true,
    keywords: 'md5 sha1 sha256 sha512 checksum digest',
  },
  { id: 'bip39-passphrase-generator', icon: WalletCards, category: 'crypto' },
  { id: 'encrypt-decrypt-text', icon: Lock, category: 'crypto', keywords: 'aes cipher' },
  { id: 'hmac-generator', icon: MessageSquare, category: 'crypto' },
  {
    id: 'otp-code-generator',
    icon: Smartphone,
    category: 'crypto',
    keywords: 'totp 2fa mfa authenticator',
  },
  { id: 'password-strength-analyzer', icon: Target, category: 'crypto' },
  { id: 'rsa-key-pair-generator', icon: Key, category: 'crypto' },

  {
    id: 'token-generator',
    icon: Shuffle,
    category: 'generator',
    featured: true,
    keywords: 'password random secret',
  },
  { id: 'ulid-generator', icon: Snowflake, category: 'generator' },
  { id: 'uuids-generator', icon: Fingerprint, category: 'generator', keywords: 'guid' },

  { id: 'base64-string-encode-decode', icon: FileCode2, category: 'converter', featured: true },
  { id: 'base64-file-converter', icon: File, category: 'converter' },
  {
    id: 'date-time-converter',
    icon: Clock,
    category: 'converter',
    keywords: 'timestamp unix epoch iso8601',
  },
  {
    id: 'integer-base-converter',
    icon: Calculator,
    category: 'converter',
    keywords: 'hex binary octal decimal radix',
  },
  { id: 'roman-numeral-converter', icon: Crown, category: 'converter' },
  { id: 'text-to-ascii-binary', icon: Binary, category: 'converter' },
  { id: 'text-to-unicode', icon: Languages, category: 'converter' },

  { id: 'json-diff', icon: GitCompare, category: 'format', featured: true },
  { id: 'json-to-yaml', icon: FileText, category: 'format', featured: true },
  { id: 'json-beautify-format', icon: Code, category: 'format', keywords: 'prettify pretty print' },
  { id: 'json-compress', icon: Archive, category: 'format', keywords: 'minify' },
  { id: 'json-to-csv', icon: Table, category: 'format' },
  { id: 'json-to-toml', icon: FileCog, category: 'format' },
  { id: 'json-to-xml', icon: Code, category: 'format' },
  { id: 'markdown-to-html', icon: FileDown, category: 'format' },
  { id: 'sql-beautify-format', icon: Database, category: 'format', keywords: 'prettify query' },
  { id: 'toml-to-json', icon: FileJson, category: 'format' },
  { id: 'toml-to-yaml', icon: FileText, category: 'format' },
  { id: 'xml-to-json', icon: Code2, category: 'format' },
  { id: 'yaml-to-json', icon: FileJson, category: 'format' },
  { id: 'yaml-to-toml', icon: FileCog, category: 'format' },

  { id: 'case-converter', icon: Type, category: 'text' },
  { id: 'iban-validator-parser', icon: CreditCard, category: 'text' },
  { id: 'list-converter', icon: List, category: 'text' },
  { id: 'phone-parser-formatter', icon: Phone, category: 'text' },
  {
    id: 'text-statistics',
    icon: ChartNoAxesColumn,
    category: 'text',
    keywords: 'word count character count',
  },
  { id: 'text-to-nato-alphabet', icon: Radio, category: 'text' },

  {
    id: 'url-encoder-decoder',
    icon: Link,
    category: 'web',
    featured: true,
    keywords: 'percent uri escape',
  },
  { id: 'basic-auth-generator', icon: UserCheck, category: 'web' },
  { id: 'chmod-calculator', icon: FileLock2, category: 'web', keywords: 'permission' },
  { id: 'crontab-expression-generator', icon: Clock, category: 'web', keywords: 'cron schedule' },
  { id: 'device-info', icon: Smartphone, category: 'web', keywords: 'screen resolution browser' },
  { id: 'html-entities', icon: Code, category: 'web', keywords: 'escape' },
  { id: 'html-wysiwyg-editor', icon: Edit, category: 'web' },
  { id: 'http-status-codes', icon: Globe, category: 'web', keywords: '404 500 response' },
  { id: 'jwt-parser', icon: FileJson, category: 'web', keywords: 'token decode bearer' },
  { id: 'keycode-info', icon: Keyboard, category: 'web' },
  { id: 'mime-types', icon: FileType, category: 'web', keywords: 'content-type file extension' },
  { id: 'open-graph-generator', icon: Globe, category: 'web' },
  { id: 'url-parser', icon: Link2, category: 'web' },
  { id: 'user-agent-parser', icon: Users, category: 'web' },

  { id: 'ipv4-address-converter', icon: ArrowLeftRight, category: 'network' },
  {
    id: 'ipv4-network-calculator',
    icon: Network,
    category: 'network',
    keywords: 'subnet cidr netmask',
  },
  { id: 'ipv4-range-expander', icon: Expand, category: 'network' },
  { id: 'ipv6-ula-generator', icon: Globe, category: 'network' },
  { id: 'mac-address-generator', icon: Shuffle, category: 'network' },
  { id: 'mac-address-lookup', icon: Search, category: 'network', keywords: 'oui vendor' },

  {
    id: 'color-picker',
    icon: Palette,
    category: 'design',
    featured: true,
    keywords: 'hex rgb hsl',
  },
  { id: 'qr-code-generator', icon: QrCode, category: 'design' },
  { id: 'svg-placeholder-generator', icon: Image, category: 'design' },
  { id: 'wifi-qr-code-generator', icon: Wifi, category: 'design' },

  { id: 'chronometer', icon: Timer, category: 'math', keywords: 'stopwatch timer' },
  { id: 'eta-calculator', icon: Clock, category: 'math' },
  { id: 'math-evaluator', icon: Calculator, category: 'math' },
  { id: 'temperature-converter', icon: Thermometer, category: 'math' },
] as const satisfies readonly ToolDefinition[];

export type ToolId = (typeof tools)[number]['id'];
export type Tool = ToolDefinition & { id: ToolId };

const toolsById = new Map<string, Tool>(tools.map((tool) => [tool.id, tool]));

export function getTool(id: string): Tool | undefined {
  return toolsById.get(id);
}

export function getToolsByCategory(category: CategoryId): Tool[] {
  return tools.filter((tool) => tool.category === category);
}
