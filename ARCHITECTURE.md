# ProofPix Architecture Deep Dive

## 🏗️ System Architecture

```
                    PROOFPIX DECENTRALIZED ARCHITECTURE
    
    ┌─────────────────────────────────────────────────────────────────────┐
    │                        USER'S BROWSER                               │
    │  ┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐ │
    │  │   File Upload   │────│  SHA-256 Hash    │────│  Web Crypto API │ │
    │  │  (Drag & Drop)  │    │  (Client-Side)   │    │  (Privacy-First)│ │
    │  └─────────────────┘    └──────────────────┘    └─────────────────┘ │
    │            │                       │                       │        │
    │            │              ┌────────▼────────┐               │        │
    │            │              │  React Frontend │               │        │
    │            │              │   (TypeScript)  │               │        │
    │            │              └─────────────────┘               │        │
    └────────────┼────────────────────────┼────────────────────────┼────────┘
                 │                       │                       │
                 │              ┌────────▼────────┐               │
                 │              │  IC Agent       │               │
                 │              │  (@dfinity)     │               │
                 │              └─────────────────┘               │
                 │                       │                       │
    ═════════════┼═══════════════════════┼═══════════════════════┼════════
                 │           INTERNET COMPUTER NETWORK          │
    ═════════════┼═══════════════════════┼═══════════════════════┼════════
                 │                       │                       │
          ┌──────▼──────┐      ┌─────────▼─────────┐      ┌──────▼──────┐
          │   Asset     │      │   Credential      │      │   Future    │
          │  Canister   │      │    Canister       │      │ NFT Receipt │
          │ (Frontend)  │◄────►│   (Backend)       │◄────►│  Canister   │
          │             │      │                   │      │ (Optional)  │
          └─────────────┘      └───────────────────┘      └─────────────┘
                 │                       │                       │
          ┌──────▼──────┐      ┌─────────▼─────────┐      ┌──────▼──────┐
          │  Static     │      │ Stable B-Tree     │      │   DIP-721   │
          │   Assets    │      │    Storage        │      │  Standard   │
          │ (HTML/CSS/  │      │ (Persistent Data) │      │    NFTs     │
          │   JS)       │      │                   │      │             │
          └─────────────┘      └───────────────────┘      └─────────────┘
```

## 🔐 Cryptographic Flow

```
USER FILE → CLIENT HASH → IC SIGNATURE → CREDENTIAL JSON
    │            │              │              │
    │         SHA-256         t-ECDSA      C2PA Format
    │        (Browser)       (IC Chain)    (Standard)
    │                                          │
    │                                          ▼
    └─────────── VERIFICATION PROCESS ─────────┘
                     (Hash + Verify)
```

## 📊 Data Structures

### Backend Storage
```rust
struct CredentialRecord {
    hash: [u8; 32],           // File fingerprint
    media_type: String,       // MIME type
    signature_hex: String,    // Cryptographic proof
    timestamp_ns: u64,        // IC time
}

// Storage: StableBTreeMap<[u8; 32], CredentialRecord>
// Key: SHA-256 hash → Value: Credential record
```

### Frontend State
```typescript
interface FileState {
    file: File,              // Original file
    hash: Uint8Array,        // Computed hash
    preview: string,         // Object URL
}

interface SignResponse {
    credential_json: string,  // C2PA credential
    signature_hex: string,   // Hex signature
    timestamp_iso: string,   // Readable time
}
```

## 🚦 API Flow

```
Frontend                    Backend Canister
   │                             │
   ├─ sign_asset(hash, type) ────┤
   │                             ├─ Validate input
   │                             ├─ Check duplicates
   │                             ├─ Generate signature
   │                             ├─ Store credential
   │                             └─ Return signed JSON
   │◄── SignResponse ────────────┤
   │                             │
   ├─ verify_asset(hash) ────────┤
   │                             ├─ Lookup hash
   │                             ├─ Verify signature
   │                             └─ Return validation
   │◄── VerifyResponse ──────────┤
   │                             │
   ├─ get_stats() ───────────────┤
   │                             └─ Return counters
   │◄── StatsResponse ───────────┤
```

## 🌐 Network Topology

```
                    Internet Computer Subnet
    ┌───────────────────────────────────────────────────────┐
    │  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐ │
    │  │   Node 1    │    │   Node 2    │    │   Node 3    │ │
    │  │ (Replica)   │    │ (Replica)   │    │ (Replica)   │ │
    │  └─────────────┘    └─────────────┘    └─────────────┘ │
    │           │                 │                 │        │
    │  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐ │
    │  │   Node 4    │    │   Node 5    │    │   Node 6    │ │
    │  │ (Replica)   │    │ (Replica)   │    │ (Replica)   │ │
    │  └─────────────┘    └─────────────┘    └─────────────┘ │
    └───────────────────────────────────────────────────────┘
                              │
                    Consensus & Replication
                              │
        ┌─────────────────────────────────────────┐
        │        ProofPix Canisters               │
        │  ┌─────────────┐    ┌─────────────┐     │
        │  │  Frontend   │    │  Backend    │     │
        │  │  Canister   │    │  Canister   │     │
        │  └─────────────┘    └─────────────┘     │
        └─────────────────────────────────────────┘
```

## 🔒 Security Model

### Client-Side Security
- ✅ Files never leave user's device
- ✅ SHA-256 computed in browser
- ✅ No sensitive data transmitted

### Canister Security  
- ✅ Input validation on all endpoints
- ✅ Duplicate hash prevention
- ✅ Stable storage for persistence
- ✅ IC consensus for integrity

### Cryptographic Security
- ✅ SHA-256 for file integrity
- ✅ t-ECDSA for authenticity (dev keys for MVP)
- ✅ Timestamping for non-repudiation
- ✅ C2PA compliance for interoperability 