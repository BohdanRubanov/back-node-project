import { UnauthorizedError } from "../../shared/errors.js";
import type { AuthService, AuthServiceDeps } from "./auth.types.js";

export function createAuthService({
	users,
	sessions,
	passwords,
	tokens,
	refreshTtlMs,
}: AuthServiceDeps): AuthService {
	const refreshExpiresAt = () =>
		Temporal.Now.instant().add({ milliseconds: refreshTtlMs });

	return {
		async register(input) {
			const email = input.email.trim().toLowerCase();
			const passwordHash = await passwords.hash(input.password);
			const user = await users.create({ email, passwordHash });
			return { id: user.id, email: user.email };
		},
		async login(input) {
			const email = input.email.trim().toLowerCase();
			const user = await users.getByEmail(email);

			if (
				!user ||
				!(await passwords.verify(user.passwordHash, input.password))
			) {
				throw new UnauthorizedError("Invalid credentials");
			}

			const refreshToken = tokens.signRefresh(user.id);

			await sessions.create({
				userId: user.id,
				expiresAt: refreshExpiresAt(),
				tokenHash: tokens.hash(refreshToken),
			});

			return {
				user: { id: user.id, email: user.email },
				accessToken: tokens.signAccess(user.id),
				refreshToken,
			};
		},
		async refresh(refreshToken) {
			const userId = tokens.verifyRefresh(refreshToken);
			const refreshHash = tokens.hash(refreshToken);
			const session = await sessions.getByHash(refreshHash);
			if (!session || session.userId !== userId) {
				throw new UnauthorizedError();
			}

			const isExpired =
				Temporal.Instant.compare(session.expiresAt, Temporal.Now.instant()) <=
				0;
			if (isExpired) throw new UnauthorizedError();

			const user = await users.getById(userId);
			if (!user) throw new UnauthorizedError();

			const newRefreshToken = tokens.signRefresh(user.id);
			const rotated = await sessions.rotate({
				oldHash: refreshHash,
				newHash: tokens.hash(newRefreshToken),
				expiresAt: refreshExpiresAt(),
			});
			if (!rotated) throw new UnauthorizedError();

			return {
				accessToken: tokens.signAccess(user.id),
				refreshToken: newRefreshToken,
			};
		},
		async me(userId) {
			const user = await users.getById(userId);
			if (!user) throw new UnauthorizedError();
			return { id: user.id, email: user.email };
		},
		async logout(token) {
			if (!token) {
				return;
			}
			await sessions.deleteByHash(tokens.hash(token));
		},
	};
}
