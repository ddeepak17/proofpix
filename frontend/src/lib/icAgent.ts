import { Actor, HttpAgent } from '@dfinity/agent';
import { Principal } from '@dfinity/principal';
import { CANISTER_ID_BACKEND, IC_HOST } from '../config';

// Types matching the backend Candid interface
export interface HashRequest {
  hash: number[];
  media_type: string;
}

export interface SignResponse {
  credential_json: string;
  signature_hex: string;
  timestamp_iso: string;
}

export interface VerifyResponse {
  valid: boolean;
  signer: string;
  timestamp_iso: string;
}

export interface StatsResponse {
  total_signed: bigint;
  total_verified: bigint;
}

export type Result<T> = { Ok: T } | { Err: Error };

export interface Error {
  AlreadyExists?: null;
  InvalidHash?: null;
  NotFound?: null;
  InvalidMediaType?: null;
  SigningFailed?: null;
}

// IDL factory for the backend canister
const idlFactory = ({ IDL }: any) => {
  const HashRequest = IDL.Record({
    'hash' : IDL.Vec(IDL.Nat8),
    'media_type' : IDL.Text,
  });
  
  const SignResponse = IDL.Record({
    'credential_json' : IDL.Text,
    'signature_hex' : IDL.Text,
    'timestamp_iso' : IDL.Text,
  });
  
  const VerifyResponse = IDL.Record({
    'valid' : IDL.Bool,
    'signer' : IDL.Text,
    'timestamp_iso' : IDL.Text,
  });
  
  const StatsResponse = IDL.Record({
    'total_signed' : IDL.Nat64,
    'total_verified' : IDL.Nat64,
  });
  
  const Error = IDL.Variant({
    'AlreadyExists' : IDL.Null,
    'InvalidHash' : IDL.Null,
    'NotFound' : IDL.Null,
    'InvalidMediaType' : IDL.Null,
    'SigningFailed' : IDL.Null,
  });
  
  const Result_SignResponse = IDL.Variant({
    'Ok' : SignResponse,
    'Err' : Error,
  });
  
  const Result_VerifyResponse = IDL.Variant({
    'Ok' : VerifyResponse,
    'Err' : Error,
  });
  
  return IDL.Service({
    'sign_asset' : IDL.Func([HashRequest], [Result_SignResponse], []),
    'verify_asset' : IDL.Func([HashRequest], [Result_VerifyResponse], ['query']),
    'get_stats' : IDL.Func([], [StatsResponse], ['query']),
  });
};

// Create HTTP agent
const agent = new HttpAgent({
  host: IC_HOST,
});

// Fetch root key for local development
if (IC_HOST.includes('localhost')) {
  agent.fetchRootKey().catch(err => {
    console.warn('Unable to fetch root key for local development:', err);
  });
}

// Create actor for the backend canister
export const backendActor = Actor.createActor(idlFactory, {
  agent,
  canisterId: Principal.fromText(CANISTER_ID_BACKEND),
});

// Utility functions for interacting with the backend

export async function signAsset(hash: Uint8Array, mediaType: string): Promise<SignResponse> {
  const request: HashRequest = {
    hash: Array.from(hash),
    media_type: mediaType,
  };
  
  const result = await backendActor.sign_asset(request) as Result<SignResponse>;
  
  if ('Ok' in result) {
    return result.Ok;
  } else {
    throw new Error(`Sign asset failed: ${Object.keys(result.Err)[0]}`);
  }
}

export async function verifyAsset(hash: Uint8Array): Promise<VerifyResponse> {
  const request: HashRequest = {
    hash: Array.from(hash),
    media_type: '', // Not needed for verification
  };
  
  const result = await backendActor.verify_asset(request) as Result<VerifyResponse>;
  
  if ('Ok' in result) {
    return result.Ok;
  } else {
    throw new Error(`Verify asset failed: ${Object.keys(result.Err)[0]}`);
  }
}

export async function getStats(): Promise<StatsResponse> {
  return await backendActor.get_stats() as StatsResponse;
}

// Utility function to compute SHA-256 hash of a file
export async function computeFileHash(file: File): Promise<Uint8Array> {
  const arrayBuffer = await file.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest('SHA-256', arrayBuffer);
  return new Uint8Array(hashBuffer);
} 