import chalk from "chalk";
import { server } from "./server";
const port = process.env.PORT || 4002;

server.listen(port, () => {
  console.log(chalk.green(`REST api en el puerto ${port}`));
});
