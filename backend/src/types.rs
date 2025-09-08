use candid::{CandidType, Deserialize};
use serde::Serialize;
use ic_stable_structures::{Storable, storable::Bound};

/// Request structure for signing or verifying an asset hash
#[derive(CandidType, Deserialize, Clone, Debug)]
pub struct HashRequest {
    pub hash: Vec<u8>,
    pub media_type: String,
}

/// Response structure for the sign_asset endpoint
#[derive(CandidType, Serialize, Clone, Debug)]
pub struct SignResponse {
    pub credential_json: String,
    pub signature_hex: String,
    pub timestamp_iso: String,
}

/// Response structure for the verify_asset endpoint
#[derive(CandidType, Serialize, Clone, Debug)]
pub struct VerifyResponse {
    pub valid: bool,
    pub signer: String,
    pub timestamp_iso: String,
}

/// Response structure for the get_stats endpoint
#[derive(CandidType, Serialize, Clone, Debug)]
pub struct StatsResponse {
    pub total_signed: u64,
    pub total_verified: u64,
}

/// Internal storage structure for credential records
#[derive(CandidType, Deserialize, Serialize, Clone, Debug)]
pub struct CredentialRecord {
    pub hash: [u8; 32],
    pub media_type: String,
    pub signature_hex: String,
    pub timestamp_ns: u64,
}

/// Error types for the canister
#[derive(CandidType, Serialize, Clone, Debug)]
pub enum Error {
    AlreadyExists,
    InvalidHash,
    NotFound,
    InvalidMediaType,
    SigningFailed,
}

/// Result type alias for canister operations
pub type Result<T> = std::result::Result<T, Error>;

// Implement Storable for CredentialRecord
impl Storable for CredentialRecord {
    fn to_bytes(&self) -> std::borrow::Cow<[u8]> {
        let encoded = candid::encode_one(&self).expect("Failed to encode CredentialRecord");
        std::borrow::Cow::Owned(encoded)
    }

    fn from_bytes(bytes: std::borrow::Cow<[u8]>) -> Self {
        candid::decode_one(&bytes).expect("Failed to decode CredentialRecord")
    }

    const BOUND: Bound = Bound::Bounded {
        max_size: 1024,
        is_fixed_size: false,
    };
} 