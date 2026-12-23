---
title: Sign a Native API Request
description: Create a native API key in Core and list virtual machines with a signed request.
---

Set your CloudStack API client's endpoint to `https://compute.zsoftly.ca/client/api`. Each request
carries your API key and a signature. Your secret key stays on your device. Keep personal Core
tokens, previous portal bearer tokens and S3 keys out of these requests.

## Get a Native Key in Core

If you already have a working native key, you can keep using it after the move. To manage it, open
**Keys from your previous portal** under **Native API keys**. Rotating a key immediately stops the
old pair from working.

To create a key, sign in to Core after your account moves. You need an approved paid account with
native access and an enabled native user. Owners and members can manage only their own keys.

1. Open **My Profile** > **API tokens** > **Native API keys** and select the account.
2. Enter a reason and a unique key name, such as `vm-inventory`.
3. Select only `listVirtualMachines` for this example. Choose the shortest lifetime that meets your
   needs.
4. Select **Review key**, check the account and permissions, then select **Create key**. Confirm
   with a second factor if prompted.
5. Save both values in a secure credential store. Core shows the secret only once.

## List Your Virtual Machines

Run the whole block in a Bash terminal with Python 3.8 or later and curl 7.76 or later. Enter your
API key at the `<API_KEY>` prompt and your secret key at the `<SECRET_KEY>` prompt. Both prompts
hide your input. Python signs the request and pipes the form directly to curl.

```bash
python3 - <<'PY' | curl --disable --silent --show-error --fail-with-body \
  --data-binary @- https://compute.zsoftly.ca/client/api
import base64
import hmac
import sys
from datetime import datetime, timedelta, timezone
from getpass import getpass
from urllib.parse import quote, urlencode

api_key = getpass("<API_KEY>: ")
secret = getpass("<SECRET_KEY>: ")
expiry = datetime.now(timezone.utc) + timedelta(minutes=5)
params = {
    "apikey": api_key,
    "command": "listVirtualMachines",
    "expires": expiry.strftime("%Y-%m-%dT%H:%M:%S.000Z"),
    "response": "json",
    "signatureversion": "3",
}


def encode_value(value):
    return quote(value, safe="*").replace("~", "%7E")


canonical = "&".join(
    f"{name}={encode_value(value)}" for name, value in sorted(params.items())
).lower()
digest = hmac.digest(secret.encode(), canonical.encode(), "sha1")
params["signature"] = base64.b64encode(digest).decode()
sys.stdout.write(urlencode(params))
PY
```

Look for `listvirtualmachinesresponse` in the JSON. Its `virtualmachine` list contains the machines
you can see. A count of zero means the request found no matches. This read creates no resources.

## How Signing Works

1. Set `signatureversion=3` and a UTC expiry. The example gives the request five minutes.
2. Sort the parameters by name, leaving out `signature`. URL-encode each value with spaces as `%20`.
   Join the `name=value` pairs with `&` and lowercase the result.
3. Compute HMAC-SHA1 over that string with the secret key. Encode the digest in Base64.
4. Add the result as `signature` and send the original parameters and signature as a form-encoded
   HTTPS POST. Preserve the case of the original values.

## Limits and Troubleshooting

- **Command unavailable.** Core lists the commands and lifetimes your account allows. A new key can
  call only the commands you selected. The previous portal's CLI and Terraform provider use a
  separate API.
- **HTTP 401.** Check that the key is active and allows `listVirtualMachines`. Check your system
  clock, then sign a fresh request. The request expiry and the key expiry are separate.
- **HTTP 429.** The public API allows up to 120 requests per 10 seconds per source IP address.
  Clients behind the same public address share this limit. Space out requests and sign each retry.
- **Finished testing.** If you created a temporary key, enter a reason under **Native API keys**,
  select **Revoke key** and confirm. Revoking it stops every client that uses it.
