import { Op } from "sequelize";
import { Project } from "../models/Project.js";
import { createProjectSchema, updateProjectSchema } from "../validation/project.schema.js";

const toOrder = (sortBy = "createdAt", order = "desc") => [
  [sortBy, order.toLowerCase() === "asc" ? "ASC" : "DESC"]
];

export const listProjects = async (req, res) => {
  const {
    page = 1,
    limit = 10,
    sortBy = "createdAt",
    order = "desc",
    status,
    search
  } = req.query;

  const where = {};
  if (status) where.status = status;
  if (search) {
    where[Op.or] = [
      { name: { [Op.like]: `%${search}%` } },
      { description: { [Op.like]: `%${search}%` } }
    ];
  }

  const offset = (Number(page) - 1) * Number(limit);

  const { rows, count } = await Project.findAndCountAll({
    where,
    order: toOrder(sortBy, order),
    limit: Number(limit),
    offset
  });

  res.json({
    ok: true,
    data: rows,
    pagination: {
      total: count,
      page: Number(page),
      pages: Math.ceil(count / Number(limit))
    }
  });
};

export const getProject = async (req, res) => {
  const project = await Project.findByPk(req.params.id);
  if (!project) return res.status(404).json({ ok: false, message: "Not found" });
  res.json({ ok: true, data: project });
};

export const createProject = async (req, res) => {
  const parsed = createProjectSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, message: parsed.error.message });
  }
  const created = await Project.create(parsed.data);
  res.status(201).json({ ok: true, data: created });
};

export const putProject = async (req, res) => {
  const parsed = updateProjectSchema.safeParse({ ...req.body, id: req.params.id });
  if (!parsed.success) {
    return res.status(400).json({ ok: false, message: parsed.error.message });
  }

  const project = await Project.findByPk(req.params.id);
  if (!project) return res.status(404).json({ ok: false, message: "Not found" });

  await project.update(parsed.data);
  res.json({ ok: true, data: project });
};

export const patchProject = async (req, res) => {
  const project = await Project.findByPk(req.params.id);
  if (!project) return res.status(404).json({ ok: false, message: "Not found" });

  // Allow partial updates on known fields only
  const allowed = ["name","description","status","progress","teamSize","bugs","testCases","startDate"];
  const payload = Object.fromEntries(
    Object.entries(req.body).filter(([k]) => allowed.includes(k))
  );

  await project.update(payload);
  res.json({ ok: true, data: project });
};

export const deleteProject = async (req, res) => {
  const project = await Project.findByPk(req.params.id);
  if (!project) return res.status(404).json({ ok: false, message: "Not found" });

  await project.destroy();
  res.json({ ok: true, message: "Deleted" });
};
