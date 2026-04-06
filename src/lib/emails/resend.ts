import { Resend } from "resend";
import config from "../../config";
const resend = new Resend(config.resend.apiKey);
export default resend;
