
import http from "node:http";

const orders = [];

const SHIPPING_SERVICE_URL =
  "http://localhost:5001/calculate-shipping";

const server = http.createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method === "POST" && req.url === "/orders") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", async () => {
      try {
        const orderData = JSON.parse(body);

        if (
          !orderData.product ||
          !Number.isFinite(orderData.weight) ||
          orderData.weight <= 0
        ) {
          res.writeHead(400);
          res.end(JSON.stringify({
            error: "اطلاعات سفارش معتبر نیست."
          }));
          return;
        }

        const shippingResponse = await fetch(
          SHIPPING_SERVICE_URL,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              weight: orderData.weight
            })
          }
        );

        if (!shippingResponse.ok) {
          throw new Error("Shipping Service error");
        }

        const shippingData = await shippingResponse.json();

        const order = {
          id: orders.length + 1,
          product: orderData.product,
          weight: orderData.weight,
          shippingCost: shippingData.shippingCost
        };

        orders.push(order);

        res.writeHead(201);
        res.end(JSON.stringify({
          message: "سفارش با موفقیت ثبت شد.",
          order
        }));

      } catch (error) {
        res.writeHead(503);
        res.end(JSON.stringify({
          error: "ارتباط با سرویس ارسال برقرار نشد یا اطلاعات نامعتبر است."
        }));
      }
    });

    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({
    error: "مسیر مورد نظر پیدا نشد."
  }));
});

server.listen(5002, () => {
  console.log("Order Service is running on port 5002");
});
