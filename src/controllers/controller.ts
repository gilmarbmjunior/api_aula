import { Request, Response } from "express";
import { connection } from "../config/db";

const executar = async (sql: string, params: any[] = []) => {
  const [retorno] = await connection.query(sql, params);
  return retorno;
};

export const lerControlador = async (req: Request, res: Response) => {
  try {
    const nome_recurso = req.params.recurso;

    const lista_recursos = await executar(`SELECT * FROM ${nome_recurso}`);

    res.status(200).json({
      sucesso: true,
      dados: lista_recursos,
    });
  } catch (err: any) {
    res.status(400).json({
      sucesso: false,
      mensagem: err.message,
    });
  }
};

export const buscarControlador = async (req: Request, res: Response) => {
  try {
    const nome_recurso = req.params.recurso;
    const id_recurso = req.params.id;

    const recurso = await executar(`SELECT * FROM ${nome_recurso} WHERE id = ?`, [id_recurso]);

    res.status(200).json({
      sucesso: true,
      dados: recurso,
    });
  } catch (err: any) {
    res.status(400).json({
      sucesso: false,
      mensagem: err.message,
    });
  }
};
