import { Request, Response } from "express";
import { connection } from "../config/db";

const executar = async (sql: string, params: any[] = []) => {
  const [linhas] = await connection.query(sql, params);
  return linhas;
};

export const lerControlador = async (req: Request, res: Response) => {
  try {
    const recurso = req.params.recurso;
    const linhas = await executar(`SELECT * FROM ${recurso}`);
    res.json(linhas);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const buscarControlador = async (req: Request, res: Response) => {
  try {
    const recurso = req.params.recurso;
    const id = req.params.id;
    const linhas = await executar(`SELECT * FROM ${recurso} WHERE id = ?`, [id]);
    res.json(linhas);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};
