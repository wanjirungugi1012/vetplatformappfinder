import { pool } from "../db.js";
import { VetModel } from "../models/vetmodel.js";

export const getVets = async (req, res) => {
  try {
    const db = await pool;
    const vets = await VetModel.getAll(db);
    res.json(vets);
  } catch (err) {
    res.status(500).send("Error fetching vets");
  }
};

export const addVet = async (req, res) => {
  try {
    const db = await pool;
    await VetModel.create(db, req.body);
    res.send("Vet profile created successfully");
  } catch (err) {
    res.status(500).send("Error creating vet");
  }
};
