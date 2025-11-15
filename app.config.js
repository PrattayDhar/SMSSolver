import 'dotenv/config';

export default ({ config }) => ({
  ...config,
  name: "SMSSolver",
  slug: "smssolver",
  version: "1.0.0",
  android: {
    package: "com.yourcompany.smssolver",
    permissions: ["RECEIVE_SMS", "READ_SMS", "INTERNET"]
  },
  extra: {
    SERVER_URL: "http://192.168.240.67:5000/otp"
  }
});
