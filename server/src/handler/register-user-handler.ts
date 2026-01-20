import { Request, Response } from "express";
import { RegisterUserUseCase } from "../use-case/register-user";
import { container } from "../di-container/container";

/**
 * 会員登録APIハンドラー
 * POST /api/users/register
 */
export const registerUserHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const registerUserUseCase = container.get<RegisterUserUseCase>(
      "RegisterUserUseCase"
    );

    const result = await registerUserUseCase.execute({
      lineUserId: req.body.lineUserId,
      lastName: req.body.lastName,
      firstName: req.body.firstName,
      lastNameKana: req.body.lastNameKana,
      firstNameKana: req.body.firstNameKana,
      birthDate: req.body.birthDate,
      gender: req.body.gender,
      postalCode1: req.body.postalCode1,
      postalCode2: req.body.postalCode2,
      prefectureCode: req.body.prefectureCode,
      city: req.body.city,
      address: req.body.address,
      building: req.body.building,
      phoneNumber: req.body.phoneNumber,
    });

    res.status(201).json(result);
  } catch (error) {
    if (error instanceof Error && error.message === "User already exists") {
      res.status(409).json({ error: "User already exists" });
      return;
    }
    throw error;
  }
};
