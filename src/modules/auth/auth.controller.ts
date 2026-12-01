import type { Request, Response } from "express";
import send_response from "../../utils/resType";
import { auth_service } from "./auth.service";

const sign_up = async (req: Request, res: Response) => {
  try {
  const result = await auth_service.sing_up(req.body, res);
  send_response(res, {
    statusCode: 201,
    success: true,
    message: 'User registered successfully',
    data: result,
  });
  } catch (error) {
    console.log("Error occurred during sign up:", error);
    send_response(res, {
      statusCode: 500,
      success: false,
      message: "Error signing up user",
      error,
    });
  }

};

const log_in = async (req: Request, res: Response) => {
  try {


    const result = await auth_service.log_in(req.body, res);
    const { refreshToken, ...userWithoutRefreshToken } = result;

    res.cookie('refreshToken', refreshToken, {
      secure: false, // http -> false , https -> true / In Production -> true
      httpOnly: true, // Prevent XSS attack
      sameSite: 'lax', // "none" , "strict", "lax" -> CSRF
      // maxAge
      path: '/',
      domain: 'localhost', // .example.com
    });
  send_response(res, {
    statusCode: 200,
    success: true,
    message: 'Login successful',
    data: userWithoutRefreshToken,
  });
  } catch (error) {
    send_response(res, {
      statusCode: 500,
      success: false,
      message: "Error logging in user",
      error,
    });
  }
};

const generate_token = async (req: Request, res: Response) => {
  try {
    // const result = await auth_service.generate_token();
    send_response(res, {
      statusCode: 200,
      success: true,
      message: "Token generated successfully",
      // data: result,
    });
  } catch (error) {
    send_response(res, {
      statusCode: 500,
      success: false,
      message: "Error generating token",
      error,
    });
  }

};

export const auth_controller = {
  sign_up,
  log_in,
  generate_token,
}