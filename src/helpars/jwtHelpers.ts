import jwt, { JwtPayload, Secret } from "jsonwebtoken";

const generateToken = (
	payload: Record<string, unknown>,
	secret: Secret,
	expiresIn: string
): string => {
	let token: string;
	// @ts-expect-error error
	token = jwt.sign(payload as JwtPayload, secret as string, {
		algorithm: "HS256",
		expiresIn: expiresIn as string,
	});

	return token;
};

const verifyToken = (token: string, secret: Secret) => {
	return jwt.verify(token, secret) as JwtPayload;
};

export const jwtHelpers = {
	generateToken,
	verifyToken,
};
