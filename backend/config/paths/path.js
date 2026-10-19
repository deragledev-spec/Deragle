import path from "path";
import {fileURLToPath} from "url";

const __fileName = fileURLToPath(import.meta.url);
const __dirName = path.dirname(__fileName);

export const PATH = {
  db : path.join(__dirName,"../database/mongodb.js"),
  env : path.join(__dirName, "../../env/.env")
}