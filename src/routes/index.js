import express from "express";
import authRoutes from "./authRoutes.js";
import alunoRoutes from "./alunoRoutes.js";

const routes = (app) => {
  app.use(express.json(), authRoutes, alunoRoutes);
};

export default routes;
