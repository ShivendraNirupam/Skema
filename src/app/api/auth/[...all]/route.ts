import { auth } from "@/lib/auth";
import arcjet, {
  BotOptions,
  detectBot,
  EmailOptions,
  protectSignup,
  shield,
  slidingWindow,
  SlidingWindowRateLimitOptions,
  validateEmail,
} from "@arcjet/next";
import { toNextJsHandler } from "better-auth/next-js";
import { headers } from "next/headers";
import { findIp } from "@arcjet/ip";

const botSetting = {
  mode: "LIVE",
  allow: ["CATEGORY:SEARCH_ENGINE"],
} satisfies BotOptions;

const restrictiveRateLimitSetting = {
  mode: "LIVE",
  max: 10,
  interval: "10m",
} satisfies SlidingWindowRateLimitOptions<[]>;

const laxRateLimitSetting = {
  mode: "LIVE",
  max: 60,
  interval: "1m",
} satisfies SlidingWindowRateLimitOptions<[]>;

const emailSetting = {
  mode: "LIVE",
  deny: ["DISPOSABLE", "INVALID", "NO_MX_RECORDS"],
} satisfies EmailOptions;

const aj = arcjet({
  key: process.env.ARCJET_KEY!,
  characteristics: ["userIdOrIp"],
  rules: [shield({ mode: "LIVE" })],
});

const authHandler = toNextJsHandler(auth);

export const { GET } = authHandler;

export async function POST(request: Request) {
  const clonedRequest = request.clone()
  const decision = await checkArcjet(request);
  if(decision.isDenied()) {
    if(decision.reason.isRateLimit()) {
      return new Response(null, { status: 429 })
    } else if(decision.reason.isEmail()) {
      let message: string;

      if(decision.reason.emailTypes.includes("DISPOSABLE")) {
        message = "DISPOSABLE email types are not allowed"
      } else if(decision.reason.emailTypes.includes("INVALID")) {
        message = "INVALID email"
      } else if(decision.reason.emailTypes.includes("NO_MX_RECORDS")) {
        message = "Email domain is not valid"
      } else {
        message = "Email Address is not allowed"
      }

      return Response.json( {message }, {status: 400})
    } else {
      return new Response(null, {status: 403})
    }

  }
  return authHandler.POST(clonedRequest);
}

async function checkArcjet(request: Request) {
  const body = (await request.json()) as unknown; //By default it casts as any (not), use unknown
  const session = await auth.api.getSession({ headers: request.headers });
  const userIdOrIp = (session?.user.id ?? findIp(request)) || "127.0.01";

  if (request.url.endsWith("/auth/signup")) {
    if (
      body &&
      typeof body === "object" &&
      "email" in body &&
      typeof body.email === "string"
    ) {
      return aj
        .withRule(
          protectSignup({
            email: emailSetting,
            bots: botSetting,
            rateLimit: restrictiveRateLimitSetting,
          })
        )
        .protect(request, { email: body.email, userIdOrIp });
    } else {
      return aj
        .withRule(detectBot(botSetting))
        .withRule(slidingWindow(laxRateLimitSetting))
        .protect(request, { userIdOrIp });
    }
  }

  return aj
    .withRule(detectBot(botSetting))
    .withRule(slidingWindow(laxRateLimitSetting))
    .protect(request, { userIdOrIp })
}
