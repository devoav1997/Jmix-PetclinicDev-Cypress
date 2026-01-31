Cypress BDD Automation – Jmix Petclinic
📌 Deskripsi

Project ini berisi automation testing menggunakan:

Cypress

Cucumber (BDD)

Cypress Cucumber Preprocessor

Jmix Petclinic Demo

Testing mencakup:

Login Testing

Create Pet Testing

UI Validation

Form Validation



⚙️ Persyaratan (Requirements)

Pastikan sudah install:

1️⃣ Node.js

Minimal:

Node.js >= 18


Cek versi:

node -v
npm -v

2️⃣ NPM / Yarn

Biasanya sudah ikut Node.js

3️⃣ Cypress

Install via project dependency.

4️⃣ Browser

Support:

Chrome (Recommended)

Edge

Electron (Default Cypress)

📦 Install Dependency

Clone project lalu jalankan:

npm install


Jika Cypress belum terinstall:

npx cypress install

🚀 Cara Menjalankan Automation
▶️ Open Cypress UI Mode
npx cypress open


Lalu pilih:

E2E Testing → Browser → Run Spec

▶️ Run Headless Mode
npx cypress run

▶️ Run Specific Feature
npx cypress run --spec "cypress/e2e/features/create_pet.feature"

📂 Struktur Project
cypress/
 ├ e2e/
 │ ├ features/
 │ │ ├ login.feature
 │ │ ├ create_pet.feature
 │ │
 │ ├ step_definitions/
 │ │ ├ login.steps.js
 │ │ ├ create_pet.steps.js
 │
 ├ support/
 │ ├ commands.js
 │ ├ e2e.js

🧾 Feature Yang Diuji
🔐 Login Feature

Login berhasil

Login gagal

Username kosong

Password kosong

Password masking

Toggle password

Remember me (demo skip)

🐾 Create Pet Feature

Open Create Form

Create Pet Success

Cancel Create Pet

🌐 Base URL

Default:

https://demo.jmix.io/petclinic/login


Biasanya diset di:

cypress.config.js

🛠 Tips Jika Error
❌ Cypress Not Installed

Run:

npx cypress install