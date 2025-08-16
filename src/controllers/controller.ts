import { Request, Response } from "express";
import { connection } from "../config/db";

const executar = async (sql: string, params: any[] = []) => {
  const [rows] = await connection.query(sql, params);
  return rows;
};

export const lerControlador = async (req: Request, res: Response) => {
  try {
    const recurso = req.params.recurso;
    const rows = await executar(`SELECT * FROM ${recurso}`);
    res.json(rows);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const buscarControlador = async (req: Request, res: Response) => {
  try {
    const recurso = req.params.recurso;
    const id = req.params.id;
    const rows = await executar(`SELECT * FROM ${recurso} WHERE id = ?`, [id]);
    res.json(rows);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};
