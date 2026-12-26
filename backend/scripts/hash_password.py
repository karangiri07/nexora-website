"""Generate the ADMIN_PASSWORD_HASH value:  python scripts/hash_password.py"""
import getpass

import bcrypt

pw = getpass.getpass("Admin password (min 12 chars): ")
if len(pw) < 12:
    raise SystemExit("Use at least 12 characters.")
if pw != getpass.getpass("Repeat password: "):
    raise SystemExit("Passwords do not match.")
print(bcrypt.hashpw(pw.encode()[:72], bcrypt.gensalt(12)).decode())
