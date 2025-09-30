const { parsed: env } = require('dotenv').config();
const fs = require('fs');
const path = require('path');

const requiredKeys = ['MAPBOX_KEY'];
const missingKeys = requiredKeys.filter((key) => !env || !env[key]);
if (missingKeys.length > 0) {
	console.error(`Missing required environment variables: ${missingKeys.join(', ')}`);
	process.exit(1);
}

const envTsPath = path.join(__dirname, '../src/environments/environment.ts');
const envDevPath = path.join(__dirname, '../src/environments/environment.development.ts');

const envTsContent =
	'export const environment = {\n' +
	Object.entries(env)
		.map(([key, value]) => `  ${key}: '${value}'`)
		.join(',\n') +
	'\n};\n';


fs.writeFileSync(envTsPath, envTsContent);
if (!fs.existsSync(envDevPath)) {
	fs.writeFileSync(envDevPath, envTsContent);
	console.log(`environment.development.ts file created at ${envDevPath}`);
} else {
	fs.writeFileSync(envDevPath, envTsContent);
	console.log(`environment.development.ts file updated at ${envDevPath}`);
}

console.log(`environment.ts file created with the following content:\n`);
console.log(envTsContent);
console.log(`environment.development.ts file created with the following content:\n`);
console.log(envTsContent);