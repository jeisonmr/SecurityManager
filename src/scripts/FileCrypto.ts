import _sodium from 'libsodium-wrappers-sumo';

const KEY_LENGTH = 32; // crypto_pwhash_BYTES

// Formato del archivo .enc: [salt(16B)] [header(24B)] [datos cifrados]
const deriveKey = (password: string, salt: Uint8Array): Uint8Array => {
  return _sodium.crypto_pwhash(
    KEY_LENGTH,
    password,
    salt,
    _sodium.crypto_pwhash_OPSLIMIT_INTERACTIVE,
    _sodium.crypto_pwhash_MEMLIMIT_INTERACTIVE,
    _sodium.crypto_pwhash_ALG_ARGON2ID13
  );
};

export const encryptFileWithPassword = async (file: File, password: string): Promise<Blob> => {
  await _sodium.ready;
  const sodium = _sodium;

  const salt = sodium.randombytes_buf(sodium.crypto_pwhash_SALTBYTES);
  const key = deriveKey(password, salt);

  const { state, header } = sodium.crypto_secretstream_xchacha20poly1305_init_push(key);

  const data = new Uint8Array(await file.arrayBuffer());
  const encrypted = sodium.crypto_secretstream_xchacha20poly1305_push(
    state,
    data,
    null,
    sodium.crypto_secretstream_xchacha20poly1305_TAG_FINAL
  );

  const out = new Uint8Array(salt.length + header.length + encrypted.length);
  out.set(salt, 0);
  out.set(header, salt.length);
  out.set(encrypted, salt.length + header.length);

  return new Blob([out], { type: 'application/octet-stream' });
};

export const decryptFileWithPassword = async (blob: Blob, password: string): Promise<Blob> => {
  await _sodium.ready;
  const sodium = _sodium;

  const data = new Uint8Array(await blob.arrayBuffer());
  const saltLen = sodium.crypto_pwhash_SALTBYTES;
  const headerLen = sodium.crypto_secretstream_xchacha20poly1305_HEADERBYTES;

  if (data.length < saltLen + headerLen) {
    throw new Error('Archivo inválido o corrupto');
  }

  const salt = data.slice(0, saltLen);
  const header = data.slice(saltLen, saltLen + headerLen);
  const body = data.slice(saltLen + headerLen);

  const key = deriveKey(password, salt);
  const state = sodium.crypto_secretstream_xchacha20poly1305_init_pull(header, key);
  const result = sodium.crypto_secretstream_xchacha20poly1305_pull(state, body, null);

  if (!result) {
    throw new Error('Error de autenticación: clave incorrecta');
  }

  return new Blob([new Uint8Array(result.message)], { type: 'application/octet-stream' });
};
