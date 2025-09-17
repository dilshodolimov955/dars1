import { sleep } from "./sleep.js";
import { getRandom } from "./random.js";
import { Person } from "./person.js";

const randomMs = getRandom();
console.log(`Tasodifiy kutish vaqti: ${randomMs} ms`);

await sleep(randomMs);

const person = new Person("John Doe", 2000);
console.log(person.getInfo());
