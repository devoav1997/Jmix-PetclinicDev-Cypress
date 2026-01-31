# Cypress BDD Automation – Jmix Petclinic

---

## 📌 Deskripsi

Project ini berisi automation testing menggunakan:

* Cypress
* Cucumber (BDD)
* Cypress Cucumber Preprocessor
* Jmix Petclinic Demo

Testing mencakup:

* Login Testing
* Create Pet Testing
* UI Validation
* Form Validation

---

## ⚙️ Persyaratan (Requirements)

Pastikan sudah install:

### 1️⃣ Node.js

Minimal:

```
Node.js >= 18
```

Cek versi:

```bash
node -v
npm -v
```

---

### 2️⃣ NPM / Yarn

Biasanya sudah ikut Node.js.

---

### 3️⃣ Cypress

Install via dependency project.

---

### 4️⃣ Browser

Support:

* Chrome (Recommended)
* Edge
* Electron (Default Cypress)

---

## 📦 Install Dependency

Clone project lalu jalankan:

```bash
npm install
```

Jika Cypress belum terinstall:

```bash
npx cypress install
```

---

## 🚀 Cara Menjalankan Automation

---

### ▶️ Open Cypress UI Mode

```bash
npx cypress open
```

Lalu pilih:

```
E2E Testing → Browser → Run Spec
```

---

### ▶️ Run Headless Mode

```bash
npx cypress run
```

---

### ▶️ Run Specific Feature

```bash
npx cypress run --spec "cypress/e2e/features/create_pet.feature"
```

---

## 📂 Struktur Project

```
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
```

---

## 🧾 Feature Yang Diuji

---

### 🔐 Login Feature

* Login berhasil
* Login gagal
* Username kosong
* Password kosong
* Password masking
* Toggle password
* Remember me (demo skip)

---

### 🐾 Create Pet Feature

* Open Create Form
* Create Pet Success
* Cancel Create Pet

---

## 🌐 Base URL

Default:

```
https://demo.jmix.io/petclinic/login
```

Biasanya diset di:

```
cypress.config.js
```

---

## 🛠 Tips Jika Error

---

### ❌ Cypress Not Installed

Jalankan:

```bash
npx cypress install
```

---

### ❌ Node Version Tidak Support

Cek:

```bash
node -v
```

Upgrade jika < 18.

---

### ❌ Dependency Error

Hapus dan install ulang:

```bash
rm -rf node_modules
npm install
```

---

