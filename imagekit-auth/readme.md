## ImageKit Auth Service

A lightweight Express service that generates ImageKit client-side upload authentication parameters. Built as a workaround for environments where the Node `crypto` APIs are restricted (e.g., some serverless targets), so uploads can still be securely authenticated from the client.

### Features
- Generates ImageKit authentication parameters via `GET /authenticate-upload`.
- Health check via `GET /`.
- Optional startup verification against your app’s user JWT secret.

### Requirements
- Node.js 18+ recommended.
- An ImageKit account with a Private Key.

### Environment
Copy `env.example` to `.env` and fill values:

- `PORT`: Port to run the service (default `4000`).
- `SERVER`: Base URL that exposes `GET /verify/secret/user` which returns a JWT to verify your `USER_JWT_SECRET` on startup (e.g., `http://localhost:3000`).
- `USER_JWT_SECRET`: Secret used by your main app to sign user tokens. This service uses it to verify tokens at startup.
- `IMAGEKIT_PRIVATE_KEY`: ImageKit private key used to generate upload auth params.

Refer to `services/imagekit-auth/env.example` for a commented template.

### Install
```bash
cd services/imagekit-auth
npm install
```

### Run
Option A: Build then run (no extra dev deps)
```bash
# ensure .env is set
npx tsc
node dist/index.js
```

Option B: Run directly with ts-node (installs on demand)
```bash
npx ts-node src/index.ts
```

### Endpoints
- `GET /` — Health check
	- Response: `{ "msge": "alive" }`

- `GET /authenticate-upload` — Returns ImageKit authentication parameters
	- Response example:
		```json
		{
			"token": "<string>",
			"expire": 1736620000,
			"signature": "<hex>"
		}
		```

### Startup Verification
On boot, the service fetches `GET ${SERVER}/verify/secret/user` and verifies the returned `token` using `USER_JWT_SECRET`. This helps ensure the secret matches your main app’s signing secret.

If your app doesn’t expose this endpoint yet, either:
- Add an endpoint that returns `{ token: <jwt signed with USER_JWT_SECRET> }`, or
- Temporarily remove/adjust the verification in `src/index.ts`.

### Quick Test
```bash
# health
curl -s http://localhost:${PORT:-4000}/ | jq

# imagekit auth params
curl -s http://localhost:${PORT:-4000}/authenticate-upload | jq
```

### Notes & Security
- The included `authMiddleware` is currently not applied to routes. If you want to restrict `GET /authenticate-upload` to authenticated users only, apply the middleware to that route.
- Do not expose your `IMAGEKIT_PRIVATE_KEY` to the client. This service runs server-side only.
- CORS is not configured by default. If you call this service from a browser on another origin, consider adding CORS middleware.

### Troubleshooting
- 500 on `/authenticate-upload`: Ensure `IMAGEKIT_PRIVATE_KEY` is set and valid.
- Verification failed at startup: Confirm `SERVER` is reachable and the token it returns is signed with `USER_JWT_SECRET`.
- ESM/loader warnings: This project uses `"type": "module"` and `module: "nodenext"`. Prefer the build-and-run approach if your environment is strict.

since vercel doesnt support (crypto package) particular service was not working as quick solution , a light weight service has made to
deploy in a light weight vms


// add other informatjis
