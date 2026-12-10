import { CLI_VERSION, c } from "./constants"
import { handleAdd } from "./commands/add"
import { handleDiff } from "./commands/diff"
import { printHelp } from "./commands/help"
import { handleInit } from "./commands/init"
import { handleList } from "./commands/list"
import { handleTheme } from "./commands/theme"
import { handleUpdate } from "./commands/update"

async function main() {
  const args = process.argv.slice(2)
  const command = args[0]
  const cwd = process.cwd()

  if (!command || command === "--help" || command === "-h" || command === "help") {
    printHelp()
    return
  }

  if (command === "--version" || command === "-v") {
    console.log(CLI_VERSION)
    return
  }

  if (command === "init") return handleInit(cwd)
  if (command === "list" || command === "ls") return handleList(cwd)
  if (command === "add") return handleAdd(cwd, args.slice(1))
  if (command === "diff") return handleDiff(cwd, args.slice(1))
  if (command === "update" || command === "upgrade") return handleUpdate(cwd, args.slice(1))
  if (command === "theme") return handleTheme(cwd, args.slice(1))

  console.error(`${c.red}✖ Unknown command "${command}".${c.reset}`)
  printHelp()
  process.exit(1)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
