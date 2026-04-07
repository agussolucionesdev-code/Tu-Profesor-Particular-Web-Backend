import { Request, Response } from "express";
import { subjectService } from "../services/subject.service";

export const createSubject = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res
        .status(400)
        .json({ success: false, message: "El nombre es obligatorio" });
    }

    const newSubject = await subjectService.create(name);
    res.status(201).json({ success: true, data: newSubject });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message:
        error.code === "P2002"
          ? "Ya existe una materia con ese nombre"
          : "Error al crear materia",
    });
  }
};

export const getSubjects = async (_req: Request, res: Response) => {
  try {
    const subjects = await subjectService.getAll();
    res.status(200).json({ success: true, data: subjects });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Error al obtener materias" });
  }
};
