import { ToDo } from "./core";
import { Item } from "./core";

const filepath = "./lista.json";
const todo = new ToDo(filepath);
const port = 3000;

type ItemBody = {
  description: string;
};

function jsonResponse(data: any, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

async function parseBody(request: Request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

function validateItemBody(body: any): { valid: boolean; error?: string } {
  if (!body) {
    return { valid: false, error: "Invalid JSON body" };
  }

  if (!("description" in body)) {
    return { valid: false, error: "Field 'description' is required" };
  }

  if (typeof body.description !== "string") {
    return { valid: false, error: "Field 'description' must be a string" };
  }

  if (body.description.trim().length === 0) {
    return { valid: false, error: "Field 'description' cannot be empty" };
  }

  return { valid: true };
}

function validateIndex(indexParam: string | null): {
  valid: boolean;
  index?: number;
  error?: string;
} {
  const index = Number(indexParam);

  if (!indexParam || isNaN(index) || index < 0) {
    return { valid: false, error: "Invalid 'index' parameter" };
  }

  return { valid: true, index };
}

const server = Bun.serve({
  port: port,
  async fetch(request: Request) {
    const url = new URL(request.url);
    const method = request.method;
    const pathname = url.pathname;
    const searchParams = url.searchParams;

    if (pathname === "/items" && method === "GET") {
      const items = await todo.getItems();
      return jsonResponse(items.map((item) => item.toJSON()));
    }

    if (pathname === "/items" && method === "POST") {
      const body = await parseBody(request);
      const validation = validateItemBody(body);

      if (!validation.valid) {
        return jsonResponse({ error: validation.error }, 400);
      }

      try {
        const item = new Item(body.description);
        await todo.addItem(item);

        return jsonResponse(
          {
            message: "Item added successfully",
            item: item.toJSON(),
          },
          201,
        );
      } catch {
        return jsonResponse({ error: "Failed to add item" }, 500);
      }
    }

    if (pathname === "/items" && method === "PUT") {
      const indexValidation = validateIndex(searchParams.get("index"));
      if (!indexValidation.valid) {
        return jsonResponse({ error: indexValidation.error }, 400);
      }

      const body = await parseBody(request);
      const validation = validateItemBody(body);

      if (!validation.valid) {
        return jsonResponse({ error: validation.error }, 400);
      }

      try {
        const item = new Item(body.description);
        await todo.updateItem(indexValidation.index!, item);

        return jsonResponse({
          message: "Item updated successfully",
          item: item.toJSON(),
        });
      } catch {
        return jsonResponse({ error: "Failed to update item" }, 500);
      }
    }

    if (pathname === "/items" && method === "DELETE") {
      const indexValidation = validateIndex(searchParams.get("index"));
      if (!indexValidation.valid) {
        return jsonResponse({ error: indexValidation.error }, 400);
      }

      try {
        await todo.removeItem(indexValidation.index!);
        return jsonResponse({ message: "Item removed successfully" });
      } catch {
        return jsonResponse({ error: "Failed to remove item" }, 500);
      }
    }

    return jsonResponse({ error: "Not found" }, 404);
  },
});

console.log(`Servidor rodando em http://localhost:${port}`);
