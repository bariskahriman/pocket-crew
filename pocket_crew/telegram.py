"""The few Telegram Bot API calls we need. Requests are never retried, so nothing is sent twice."""
import http.client
import json
import os
import ssl

SYSTEM_CERTIFICATES = "/etc/ssl/cert.pem"  # Python from python.org on macOS ships without any.


class TelegramError(Exception):
    pass


def certificates():
    exists = os.path.exists(SYSTEM_CERTIFICATES)
    return ssl.create_default_context(cafile=SYSTEM_CERTIFICATES if exists else None)


class Telegram:
    def __init__(self, token, chat=None):
        self.token, self.chat = token, chat

    def call(self, method, params, timeout=30):
        connection = http.client.HTTPSConnection("api.telegram.org", timeout=timeout, context=certificates())
        try:
            connection.request("POST", f"/bot{self.token}/{method}", json.dumps(params),
                               {"Content-Type": "application/json"})
            response = connection.getresponse()
            reply = json.loads(response.read(1 << 22))
        except (OSError, http.client.HTTPException, ValueError) as error:
            # The original message could contain the token, so only its type is kept.
            raise TelegramError(f"{method} failed: {type(error).__name__}") from None
        finally:
            connection.close()
        if response.status != 200 or reply.get("ok") is not True:
            raise TelegramError(f"{method} failed: HTTP {response.status}")
        return reply["result"]

    def updates(self, offset, wait=50):
        return self.call("getUpdates", {"offset": offset, "timeout": wait, "allowed_updates": ["message"]}, wait + 15)

    def typing(self):
        try:
            self.call("sendChatAction", {"chat_id": self.chat, "action": "typing"}, 5)
        except TelegramError:
            pass  # only a courtesy

    def text(self, text):
        for start in range(0, len(text), 3500):
            self.call("sendMessage", {"chat_id": self.chat, "text": text[start:start + 3500]})
