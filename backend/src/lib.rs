use ic_cdk::api::time;
use ic_cdk_macros::{init, post_upgrade, query, update};
use ic_stable_structures::{DefaultMemoryImpl, StableBTreeMap};
use sha2::{Sha256, Digest};
use std::cell::RefCell;

mod types;
pub use types::*;

// Memory management for stable structures
type Memory = DefaultMemoryImpl;
type CredentialStorage = StableBTreeMap<[u8; 32], CredentialRecord, Memory>;

// Thread-local storage for the stable structures
thread_local! {
    static CREDENTIALS: RefCell<CredentialStorage> = RefCell::new(
        StableBTreeMap::init(DefaultMemoryImpl::default())
    );
    
    static STATS: RefCell<(u64, u64)> = RefCell::new((0, 0)); // (total_signed, total_verified)
}

/// Initialize the canister
#[init]
fn init() {
    ic_cdk::println!("ProofPix backend canister initialized");
}

/// Post-upgrade hook
#[post_upgrade]
fn post_upgrade() {
    ic_cdk::println!("ProofPix backend canister upgraded");
}

/// Sign an asset hash and store the credential
#[update]
fn sign_asset(request: HashRequest) -> Result<SignResponse> {
    // Validate input
    if request.hash.len() != 32 {
        return Err(Error::InvalidHash);
    }
    
    // Validate media type
    if !is_valid_media_type(&request.media_type) {
        return Err(Error::InvalidMediaType);
    }
    
    let hash_array: [u8; 32] = request.hash.try_into()
        .map_err(|_| Error::InvalidHash)?;
    
    // Check if hash already exists
    let exists = CREDENTIALS.with(|credentials| {
        credentials.borrow().contains_key(&hash_array)
    });
    
    if exists {
        return Err(Error::AlreadyExists);
    }
    
    let timestamp_ns = time();
    
    // TODO BE-2: Replace with real t-ECDSA signing
    let signature_hex = generate_dev_signature(&hash_array);
    
    // Create credential JSON (simplified for MVP)
    let credential_json = create_credential_json(&request.media_type, &signature_hex, timestamp_ns);
    
    // Store the credential record
    let record = CredentialRecord {
        hash: hash_array,
        media_type: request.media_type.clone(),
        signature_hex: signature_hex.clone(),
        timestamp_ns,
    };
    
    CREDENTIALS.with(|credentials| {
        credentials.borrow_mut().insert(hash_array, record);
    });
    
    // Update stats
    STATS.with(|stats| {
        let mut s = stats.borrow_mut();
        s.0 += 1; // increment total_signed
    });
    
    Ok(SignResponse {
        credential_json,
        signature_hex,
        timestamp_iso: ns_to_iso_string(timestamp_ns),
    })
}

/// Verify an asset hash against stored credentials
#[query]
fn verify_asset(request: HashRequest) -> Result<VerifyResponse> {
    if request.hash.len() != 32 {
        return Err(Error::InvalidHash);
    }
    
    let hash_array: [u8; 32] = request.hash.try_into()
        .map_err(|_| Error::InvalidHash)?;
    
    let record = CREDENTIALS.with(|credentials| {
        credentials.borrow().get(&hash_array)
    });
    
    match record {
        Some(record) => Ok(VerifyResponse {
            valid: true,
            signer: "ProofPix".to_string(),
            timestamp_iso: ns_to_iso_string(record.timestamp_ns),
        }),
        None => Ok(VerifyResponse {
            valid: false,
            signer: "".to_string(),
            timestamp_iso: "".to_string(),
        })
    }
}

/// Get canister statistics
#[query]
fn get_stats() -> StatsResponse {
    STATS.with(|stats| {
        let s = stats.borrow();
        StatsResponse {
            total_signed: s.0,
            total_verified: s.1,
        }
    })
}

// Helper functions

fn is_valid_media_type(media_type: &str) -> bool {
    media_type.starts_with("image/") || media_type == "video/mp4"
}

fn generate_dev_signature(hash: &[u8; 32]) -> String {
    // TODO BE-2: Replace with real t-ECDSA chain-key signing
    // For now, use a deterministic "signature" based on the hash
    let mut hasher = Sha256::new();
    hasher.update(b"ProofPix-dev-key");
    hasher.update(hash);
    let dev_signature = hasher.finalize();
    hex::encode(dev_signature)
}

fn create_credential_json(media_type: &str, signature: &str, timestamp_ns: u64) -> String {
    // Simplified C2PA-like credential JSON structure
    format!(
        r#"{{
  "assertions": [
    {{
      "label": "c2pa.actions",
      "data": {{
        "actions": [
          {{
            "action": "c2pa.created",
            "when": "{}",
            "softwareAgent": "ProofPix/1.0"
          }}
        ]
      }}
    }}
  ],
  "signature": "{}",
  "mediaType": "{}",
  "instanceID": "urn:uuid:proofpix-{}"
}}"#,
        ns_to_iso_string(timestamp_ns),
        signature,
        media_type,
        timestamp_ns
    )
}

fn ns_to_iso_string(timestamp_ns: u64) -> String {
    // Simple conversion from nanoseconds to ISO 8601 string
    // This is a simplified implementation for the MVP
    let timestamp_secs = timestamp_ns / 1_000_000_000;
    let datetime = std::time::UNIX_EPOCH + std::time::Duration::from_secs(timestamp_secs);
    format!("{:?}", datetime).replace("SystemTime { tv_sec: ", "").replace(", tv_nsec: 0 }", "")
}

// Export candid interface
ic_cdk::export_candid!();

// Unit tests
#[cfg(test)]
mod tests {
    use super::*;
    
    #[test]
    fn test_duplicate_hash_error() {
        let request = HashRequest {
            hash: vec![1u8; 32],
            media_type: "image/png".to_string(),
        };
        
        // First call should succeed
        let result1 = sign_asset(request.clone());
        assert!(result1.is_ok());
        
        // Second call with same hash should fail
        let result2 = sign_asset(request);
        assert!(matches!(result2, Err(Error::AlreadyExists)));
    }
    
    #[test]
    fn test_invalid_hash_length() {
        let request = HashRequest {
            hash: vec![1u8; 16], // Wrong length
            media_type: "image/png".to_string(),
        };
        
        let result = sign_asset(request);
        assert!(matches!(result, Err(Error::InvalidHash)));
    }
    
    #[test]
    fn test_invalid_media_type() {
        let request = HashRequest {
            hash: vec![1u8; 32],
            media_type: "application/pdf".to_string(), // Not allowed
        };
        
        let result = sign_asset(request);
        assert!(matches!(result, Err(Error::InvalidMediaType)));
    }
    
    #[test]
    fn test_valid_media_types() {
        let valid_types = vec!["image/png", "image/jpeg", "video/mp4"];
        
        for media_type in valid_types {
            assert!(is_valid_media_type(media_type));
        }
    }
} 