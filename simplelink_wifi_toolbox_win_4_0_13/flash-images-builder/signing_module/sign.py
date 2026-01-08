"""
Signing Module for Flash Images Builder

This module provides cryptographic signing functionality for TI SimpleLink Wi-Fi device images.
It handles digital signature generation and public key extraction using OpenSSL and cryptography
libraries.

The module uses dummy keys for development and testing purposes:
- ti_dummy_public_key.pem: Public key used for verification
- ti_dummy_private_key.pem: Private key used for signing

Functions:
    buffer_sign(buffer_for_sign: bytes) -> bytes:
        Signs a binary buffer using the private key and SHA-256 algorithm.

    get_public_key() -> bytes:
        Retrieves the public key in DER format for inclusion in signed images.

This module is used by the Flash Images Builder tool to sign various image types
including vendor images, programming instruction images, and action requests
for TI CC35XXE devices.
"""

from os.path import isfile
import pathlib
import requests

from cryptography.hazmat.primitives.serialization import (
    load_pem_public_key,
    Encoding,
    PublicFormat,
)
from OpenSSL.crypto import FILETYPE_PEM
from OpenSSL.crypto import sign, load_privatekey


PUBLIC_KEY = None
PRIVATE_KEY = None


def buffer_sign(buffer_for_sign: bytes) -> bytes:
    if PRIVATE_KEY is not None:
        if not isfile(PRIVATE_KEY):
            print("SIGNING MODULE: Provided path to private key is invalid")
            return b""

        with open(PRIVATE_KEY, "rb") as f:
            priv_key_data = f.read()

        pkey = load_privatekey(FILETYPE_PEM, priv_key_data)
        signature = sign(pkey, buffer_for_sign, "sha256")

        return signature
    else:
        return b""


def get_public_key() -> bytes:
    if PUBLIC_KEY is not None:
        if not isfile(PUBLIC_KEY):
            print("SIGNING MODULE: Provided path to public key is invalid")
            return b""

        with open(PUBLIC_KEY, "rb") as pem_file:
            pem_key = pem_file.read()

        pub_key = load_pem_public_key(pem_key)
        key = pub_key.public_bytes(
            encoding=Encoding.DER,
            format=PublicFormat.SubjectPublicKeyInfo,
        )

        return key
    else:
        return b""
