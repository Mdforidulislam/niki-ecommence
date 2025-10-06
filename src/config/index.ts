import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(process.cwd(), ".env") });

export default {
	env: process.env.NODE_ENV,
	frontend_url: process.env.FRONTEND_URL,
	stripe_secret_key: process.env.STRIPE_SECRET_KEY,
	stripe_publishable_key: process.env.STRIPE_PUBLISHABLE_KEY,
	stripe_client_id: process.env.STRIPE_CLIENT_ID,
	port: process.env.PORT || 6996,
	backend_url: process.env.BACKEND_URL,
	backend_image_url: process.env.BACKEND_IMAGE_URL,
	admin_email: process.env.ADMIN_EMAIL,
	jwt: {
		jwt_secret: process.env.JWT_SECRET,
		expires_in: process.env.EXPIRES_IN,
		access_token_secret: process.env.ACCESS_TOKEN_SECRET,
		refresh_token_secret: process.env.REFRESH_TOKEN_SECRET,
		refresh_token_expires_in: process.env.REFRESH_TOKEN_EXPIRES_IN,
		reset_pass_secret: process.env.RESET_PASS_TOKEN,
		reset_pass_token_expires_in: process.env.RESET_PASS_TOKEN_EXPIRES_IN,
	},
	reset_pass_link: process.env.RESET_PASS_LINK,
	emailSender: {
		email: process.env.EMAIL,
		app_pass: process.env.APP_PASS,
	},
	paypal: {
		client_id: process.env.PAYPEL_CLIENT_ID,
		client_secret: process.env.PAYPAL_CLIENT_SECRET,
		mode: process.env.PAYPAL_MODE,
	},
	sendGrid: {
		api_key: process.env.SENDGRID_API_KEY,
		email_from: process.env.SENDGRID_EMAIL,
	},
	aws: {
		accessKeyId: process.env.AWS_ACCESS_KEY_ID,
		secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
		region: process.env.AWS_REGION,
		bucketName: process.env.AWS_BUCKET_NAME,
	},
	password: {
		password_salt: process.env.PASSWORD_SALT,
	},
	STRIPE_WEBHOOK_SECRECT:  process.env.STRIPE_WEBHOOK_SECRECT,

	paypal_credentials: {
	  paypal_client_id:	process.env.PAYPAL_CLIENT_ID,
	  paypal_secret:	process.env.PAYPAL_CLIENT_SECRET,
	  paypal_environment:	process.env.PAYPAL_ENVIRONMENT
	}
};
