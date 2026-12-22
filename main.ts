const line =
  "He left my 'I'm outside' on read for 40 minutes, then opened the door holding two coffees and said, 'I was deciding which one you'd pretend not to want.'";

import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
