import { NextResponse } from "next/server";
import { parseJson, route } from "@/lib/api";
import { createSession, destroySession } from "@/lib/auth";
import { NotFoundError } from "@/lib/errors";
import { authenticate, register } from "@/lib/services/account";
import {
  loginSchema,
  parseOrThrow,
  registrationSchema,
} from "@/lib/validation";

export async function POST(request: Request) {
  return route(async () => {
    const path = new URL(request.url).pathname;

    if (path.endsWith("/register")) {
      const body = parseOrThrow(registrationSchema, await parseJson(request));
      const account = register(body);
      await createSession(account.id);
      return NextResponse.json(account, { status: 201 });
    }

    if (path.endsWith("/login")) {
      const body = parseOrThrow(loginSchema, await parseJson(request));
      const account = authenticate(body.email, body.password);
      await createSession(account.id);
      return NextResponse.json(account);
    }

    if (path.endsWith("/logout")) {
      await destroySession();
      return new NextResponse(null, { status: 204 });
    }

    throw new NotFoundError("Unknown authentication action");
  });
}
