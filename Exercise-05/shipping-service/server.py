
from http.server import BaseHTTPRequestHandler, HTTPServer
import json


class ShippingService(BaseHTTPRequestHandler):

    def do_POST(self):
        if self.path != "/calculate-shipping":
            self.send_response(404)
            self.end_headers()
            return

        content_length = int(self.headers.get("Content-Length", 0))
        body = self.rfile.read(content_length)

        try:
            data = json.loads(body)
            weight = data.get("weight")

            if not isinstance(weight, (int, float)) or isinstance(weight, bool) or weight <= 0:
                raise ValueError("Invalid weight")

            shipping_cost = weight * 10000

            response = {
                "shippingCost": shipping_cost,
                "weight": weight
            }

            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()

            self.wfile.write(
                json.dumps(response).encode("utf-8")
            )

        except (ValueError, TypeError, json.JSONDecodeError):
            self.send_response(400)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(
                json.dumps({"error": "Invalid order data"}).encode("utf-8")
            )


server = HTTPServer(("localhost", 5001), ShippingService)

print("Shipping Service is running on port 5001")

server.serve_forever()
