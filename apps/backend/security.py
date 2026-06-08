import os
from cryptography.fernet import Fernet

# In a real app, this MUST be set in the .env file.
# For demonstration purposes in this project, we generate a fallback key if none is found.
_MASTER_KEY = os.getenv("ENCRYPTION_KEY", Fernet.generate_key().decode('utf-8'))
_cipher_suite = Fernet(_MASTER_KEY.encode('utf-8'))

def encrypt_key(plain_text: str) -> str:
    if not plain_text:
        return ""
    encrypted = _cipher_suite.encrypt(plain_text.encode('utf-8'))
    return encrypted.decode('utf-8')

def decrypt_key(encrypted_text: str) -> str:
    if not encrypted_text:
        return ""
    decrypted = _cipher_suite.decrypt(encrypted_text.encode('utf-8'))
    return decrypted.decode('utf-8')
