import { projectSchema, type Project } from "@/types/project";
import cropverse from "./cropverse.json";
import fragranceShelf from "./fragrance-shelf.json";

const raw: unknown[] = [cropverse, fragranceShelf];

export const curatedProjects: Project[] = raw.map((entry) => projectSchema.parse(entry));
