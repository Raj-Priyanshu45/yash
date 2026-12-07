export function ChatComSchematic() {
  return (
    <svg viewBox="0 0 520 220" role="img" aria-label="ChatCom WebSocket and authentication flow schematic">
      <g className="stroke-line">
        <rect x="24" y="48" width="104" height="58" />
        <rect x="152" y="48" width="104" height="58" />
        <rect x="280" y="48" width="104" height="58" />
        <rect x="408" y="48" width="88" height="58" />
        <line x1="128" y1="77" x2="152" y2="77" />
        <line x1="256" y1="77" x2="280" y2="77" />
        <line x1="384" y1="77" x2="408" y2="77" />
        <line x1="24" y1="148" x2="496" y2="148" />
        <line x1="24" y1="181" x2="496" y2="181" />
      </g>
      <g className="fill-acid" fontSize="8" letterSpacing="1">
        <text x="34" y="67">01 / CLIENT</text>
        <text x="162" y="67">02 / TICKET</text>
        <text x="290" y="67">03 / STOMP</text>
        <text x="418" y="67">04 / ROOM</text>
      </g>
      <g className="fill-bone" fontSize="7.5" letterSpacing=".7">
        <text x="34" y="86">JWT cookie</text>
        <text x="162" y="86">30s one-time</text>
        <text x="290" y="86">subscribe / send</text>
        <text x="418" y="86">membership</text>
      </g>
      <g className="stroke-acid">
        <path d="M24 116 C90 116 90 100 152 100 C214 100 214 116 280 116 C344 116 344 100 408 100 C444 100 468 116 496 116" />
      </g>
      <g className="fill-muted" fontSize="7.5" letterSpacing=".7">
        <text x="24" y="166">HTTPONLY JWT</text>
        <text x="158" y="166">REFRESH ROTATION</text>
        <text x="300" y="166">MONGODB HISTORY</text>
        <text x="24" y="199">CLOUDINARY MEDIA</text>
        <text x="190" y="199">EDIT / SOFT DELETE</text>
        <text x="370" y="199">RECONNECT SYNC</text>
      </g>
      <g className="fill-acid">
        <circle cx="24" cy="116" r="2.5" />
        <circle cx="496" cy="116" r="2.5" />
      </g>
    </svg>
  );
}

export function ShopNeticSchematic() {
  return (
    <svg viewBox="0 0 520 220" role="img" aria-label="ShopNetic multi-role commerce entity schematic">
      <g className="stroke-line">
        <rect x="28" y="60" width="132" height="104" />
        <rect x="194" y="60" width="132" height="104" />
        <rect x="360" y="60" width="132" height="104" />
        <line x1="160" y1="112" x2="194" y2="112" />
        <line x1="326" y1="112" x2="360" y2="112" />
        <line x1="28" y1="88" x2="160" y2="88" />
        <line x1="194" y1="88" x2="326" y2="88" />
        <line x1="360" y1="88" x2="492" y2="88" />
      </g>
      <g className="fill-acid" fontSize="9" letterSpacing="1.3">
        <text x="40" y="81">ROLE</text>
        <text x="206" y="81">SKU</text>
        <text x="372" y="81">ORDER</text>
      </g>
      <g className="fill-muted" fontSize="7.5" letterSpacing=".8">
        <text x="40" y="108">KEYCLOAK JWT</text>
        <text x="40" y="124">@PREAUTHORIZE</text>
        <text x="40" y="140">RBAC</text>
        <text x="206" y="108">VARIANT</text>
        <text x="206" y="124">INVENTORY</text>
        <text x="206" y="140">WAREHOUSE</text>
        <text x="372" y="108">CART</text>
        <text x="372" y="124">CHECKOUT</text>
        <text x="372" y="140">NOTIFICATION</text>
      </g>
      <g className="fill-acid">
        <circle cx="194" cy="112" r="3" />
        <circle cx="326" cy="112" r="3" />
      </g>
      <g className="stroke-acid" opacity="0.8">
        <path d="M28 188 H492" />
      </g>
      <g className="fill-muted" fontSize="8" letterSpacing="1">
        <text x="28" y="207">IDENTITY / CATALOG / CHECKOUT / FULFILMENT</text>
      </g>
    </svg>
  );
}

export function GatewaySchematic() {
  return (
    <svg viewBox="0 0 520 220" role="img" aria-label="Distributed API Gateway resilience and tracing schematic">
      <g className="stroke-line">
        <rect x="24" y="45" width="100" height="54" />
        <rect x="148" y="45" width="100" height="54" />
        <rect x="272" y="45" width="100" height="54" />
        <rect x="396" y="45" width="100" height="54" />
        <line x1="124" y1="72" x2="148" y2="72" />
        <line x1="248" y1="72" x2="272" y2="72" />
        <line x1="372" y1="72" x2="396" y2="72" />
        <line x1="24" y1="144" x2="496" y2="144" />
        <line x1="24" y1="181" x2="496" y2="181" />
      </g>
      <g className="fill-acid" fontSize="8" letterSpacing="1">
        <text x="34" y="64">01 / REQUEST</text>
        <text x="158" y="64">02 / AUTH</text>
        <text x="282" y="64">03 / LIMIT</text>
        <text x="406" y="64">04 / ROUTE</text>
      </g>
      <g className="fill-bone" fontSize="7.5" letterSpacing=".7">
        <text x="34" y="82">reactive edge</text>
        <text x="158" y="82">JWT + role</text>
        <text x="282" y="82">Redis bucket</text>
        <text x="406" y="82">fallback path</text>
      </g>
      <g className="stroke-acid">
        <path d="M24 116 C90 116 90 101 148 101 C208 101 208 116 272 116 C336 116 336 101 396 101 C440 101 466 116 496 116" />
      </g>
      <g className="fill-muted" fontSize="7.5" letterSpacing=".7">
        <text x="24" y="162">KEYCLOAK</text>
        <text x="188" y="162">RATE LIMITING</text>
        <text x="314" y="162">RESILIENCE4J</text>
        <text x="430" y="162">JAEGER</text>
        <text x="24" y="199">DISTRIBUTED TRACING</text>
        <text x="270" y="199">CUSTOM FILTERS</text>
      </g>
      <g className="fill-acid">
        <circle cx="24" cy="116" r="2.5" />
        <circle cx="496" cy="116" r="2.5" />
      </g>
    </svg>
  );
}
