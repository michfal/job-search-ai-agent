import fs from "fs"

export function loadJSON(path) {

  if (!fs.existsSync(path)) {
    return []
  }

  const data = fs.readFileSync(path, "utf-8")

  return JSON.parse(data)

}