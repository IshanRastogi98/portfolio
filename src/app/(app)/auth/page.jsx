import AuthClient from "./AuthClient";
import { seoConfig } from "@/configs/metadata";

export const metadata = seoConfig.routes["/auth"];

const AuthPage = async () => {
  return <AuthClient />;
};

export default AuthPage;
