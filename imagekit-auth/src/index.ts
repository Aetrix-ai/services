import express from "express";
import { config } from "dotenv";
import { type Request, type Response, type NextFunction } from "express";
config();
import ImageKit from "@imagekit/nodejs";
import jwt from "jsonwebtoken";
import axios from "axios";

const app = express();

const USER_JWT_SECRET = process.env.USER_JWT_SECRET;
if (!USER_JWT_SECRET) {
  throw new Error("USER_JWT_SECRET not found in env");
}

const ImagKitclient = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers["authorization"];
  if (!token) {
    return res.status(401).send("Token missing");
  }
  try {
    const decoded = jwt.verify(token, USER_JWT_SECRET);
    //@ts-ignore
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).send("Invalid token");
  }
};

app.get("/", (req, res) => {
  return res.json({
    msge: "alive",
  });
});

app.get("/authenticate-upload", (req, res) => {
  try {
    const authenticationParameters = ImagKitclient.helper.getAuthenticationParameters();
    res.json(authenticationParameters);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to get authorization parameters" });
  }
});

const port = process.env.PORT || 4000;
const server = process.env.SERVER || "http://localhost:3000";
app.listen(port, async () => {
  console.log(`Started service at ${port}`);
  console.log(`expecting server at ${server}/verify/secret/user`);
  console.log("veryfing auth parameters [jwt secret]");

  try {
    const res = await axios.get(`${server}/verify/secret/user`);
    jwt.verify(res.data.token, USER_JWT_SECRET!);
    console.log("verified successfully");
  } catch (err) {
    console.error("verification failed", err);
  }

});
